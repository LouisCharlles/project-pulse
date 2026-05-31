# Research: ClickUp Kanban Dashboard

**Date**: 2026-05-31 | **Branch**: `001-clickup-kanban-dashboard`

## 1. ClickUp API — Endpoint de Tarefas

**Decision**: Usar `GET https://api.clickup.com/api/v2/list/{list_id}/task` com header `Authorization: {CLICKUP_TOKEN}`.

**Rationale**: Endpoint oficial e estável para listar tarefas de uma lista específica. Suporta paginação via `page` query param. Retorna array `tasks` com os campos necessários: `id`, `name`, `status.status`, `priority.priority`, `date_updated`, `assignees`.

**Alternatives considered**: Endpoint de Space ou Folder descartados — mais complexos e retornam dados de múltiplos níveis sem necessidade.

**Key fields**:
- `status.status`: string livre (ex: "to do", "in progress", "complete") — mapeamento para colunas Kanban definido no contrato.
- `priority.priority`: string — valores possíveis: `"urgent"`, `"high"`, `"normal"`, `"low"`, `null`.
- `date_updated`: timestamp Unix em **milissegundos** (string).

---

## 2. Lógica de Criticidade — Regra Matemática

**Decision**: `status_critico = priority === "urgent" || (now - date_updated) > 72 * 60 * 60 * 1000`

**Rationale**: A regra é um OR lógico entre dois critérios independentes. O timestamp ClickUp é em ms, então a comparação é direta com `Date.now()`.

**Edge cases resolvidos**:
- `date_updated` ausente ou inválido → tratar como "nunca atualizado" → `status_critico = true`
- `priority` ausente ou `null` → não é urgent → critério de prioridade = false
- Tarefa `done/complete` → a regra ainda é aplicada (decisão: gestor pode querer ver histórico crítico)

---

## 3. Mapeamento de Status ClickUp → Colunas Kanban

**Decision**: Mapeamento case-insensitive por prefixo/match de palavras-chave:

| Status ClickUp (exemplos) | Coluna Kanban |
|---------------------------|---------------|
| "to do", "open", "backlog" | To Do |
| "in progress", "doing", "em andamento" | Doing |
| "complete", "done", "closed", "concluído" | Done |
| Qualquer outro | To Do (fallback) |

**Rationale**: Status no ClickUp são customizáveis por workspace. Um mapeamento por palavras-chave é mais robusto que match exato. O fallback para "To Do" garante que nenhuma tarefa suma.

---

## 4. Arquitetura BFF — Tratamento de Erros (Fail Fast)

**Decision**: Usar middleware de erro centralizado no Express. Axios interceptors para logar erros de rede. Nunca capturar e suprimir exceções.

**Pattern**:
```
ClickUp API error → Axios throws → route handler propagates → Express error middleware → log + HTTP 5xx/4xx response
```

**HTTP status codes de retorno**:
- `401` do ClickUp → BFF retorna `401` com mensagem "ClickUp token inválido ou expirado"
- `429` do ClickUp → BFF retorna `429` com mensagem "Rate limit atingido"
- Erro de rede/timeout → BFF retorna `503` com mensagem "Serviço ClickUp indisponível"

---

## 5. Stack de Testes — Jest + ts-jest

**Decision**: Jest com ts-jest transformer. Testes unitários puros para `criticality.service.ts` (sem mocks de rede).

**Rationale**: A função de criticidade é pura (entrada → saída, sem side effects), tornando os testes triviais e rápidos. ts-jest permite rodar TypeScript direto sem pré-compilação.

**4 cenários obrigatórios**:
1. Tarefa normal (priority: "normal", date_updated recente) → `status_critico: false`
2. Tarefa urgente (priority: "urgent", date_updated recente) → `status_critico: true`
3. Tarefa atrasada (priority: "normal", date_updated > 72h atrás) → `status_critico: true`
4. Tarefa urgente e atrasada (priority: "urgent", date_updated > 72h atrás) → `status_critico: true`

---

## 6. Frontend — Tooling e Estrutura

**Decision**: Vite + React 18 + TypeScript. CSS Modules ou Tailwind CSS (inline classes) para estilização. Sem biblioteca de UI de terceiros (ex: MUI, Chakra).

**Rationale**: Vite oferece DX excelente com zero config. React 18 é o padrão atual. Sem libs de UI pesadas mantém o bundle pequeno e o código transparente — conforme princípio "Simplicity Over Cleverness".

**Visual de criticidade**: Borda esquerda vermelha (`border-left: 4px solid #e53e3e`) + badge "CRÍTICO" no card. Abordagem simples e imediatamente reconhecível por um gestor.
