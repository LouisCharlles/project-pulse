# Implementation Plan: ClickUp Kanban Dashboard

**Branch**: `001-clickup-kanban-dashboard` | **Date**: 2026-05-31 | **Spec**: [spec.md](./spec.md)

## Summary

Dashboard executivo em TypeScript Full Stack (Node.js/Express BFF + React) que consome a API do ClickUp, injeta o campo `status_critico` via lógica de negócio testada (TDD), e entrega um painel Kanban visual com alertas de criticidade e métricas analíticas para gestores.

## Technical Context

**Language/Version**: TypeScript 5.x (Node.js 20 LTS no backend, React 18 no frontend)

**Primary Dependencies**:
- Backend: Express 4, Axios (HTTP client para ClickUp), dotenv, Jest (testes)
- Frontend: React 18, Vite (bundler), Axios (chamadas ao BFF)

**Storage**: N/A — dados em memória, sem persistência local

**Testing**: Jest + ts-jest (backend unit/integration); testes focados na função de criticidade

**Target Platform**: Localhost (desenvolvimento local); ambos os serviços rodam em paralelo

**Project Type**: Web application — BFF (Backend For Frontend) + SPA React

**Performance Goals**: Resposta do BFF ao frontend em menos de 5 segundos (limitada pelo tempo de resposta da API ClickUp)

**Constraints**: Prazo de 24 horas; sem autenticação de usuário; sem deploy em produção; token ClickUp nunca exposto ao frontend

**Scale/Scope**: Lista única do ClickUp pré-configurada; acesso local; número de tarefas típico de um projeto (~50–200 tarefas)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Status | Observação |
|-----------|--------|------------|
| TDD para regra de criticidade | PASS | Jest + ts-jest cobrindo 4 cenários obrigatórios |
| Clean Code & DRY | PASS | Função de criticidade isolada; TaskCard componente reutilizável |
| Simplicity Over Cleverness | PASS | Vite + React sem libs de UI pesadas; lógica direta |
| Fail Fast, Never Silently | PASS | Erros do Axios propagados com log explícito; sem try/catch vazios |
| BFF Pattern | PASS | Frontend só fala com o BFF local; nunca com o ClickUp diretamente |
| Zero Trust no Client | PASS | Token em `.env` no backend; nunca enviado ao frontend |
| TypeScript mandatório (Full Stack) | PASS | tsconfig em ambos os projetos |
| Sem sistema de autenticação | PASS | Fora do escopo conforme constituição |

**Resultado**: Todos os gates passam. Aprovado para prosseguir.

## Project Structure

### Documentation (this feature)

```text
specs/001-clickup-kanban-dashboard/
├── plan.md              # Este arquivo
├── research.md          # Fase 0
├── data-model.md        # Fase 1
├── quickstart.md        # Fase 1
├── contracts/           # Fase 1
│   └── bff-api.md
└── tasks.md             # Gerado pelo /speckit-tasks
```

### Source Code (repository root)

```text
backend/
├── src/
│   ├── services/
│   │   └── criticality.service.ts   # Função de criticidade (motor TDD)
│   ├── routes/
│   │   └── tasks.route.ts           # Endpoint BFF /api/tasks
│   ├── types/
│   │   └── clickup.types.ts         # Contratos de tipos TypeScript
│   └── server.ts                    # Entry point Express
├── tests/
│   └── criticality.service.test.ts  # Suíte TDD (4 cenários)
├── .env.example
├── package.json
└── tsconfig.json

frontend/
├── src/
│   ├── components/
│   │   ├── TaskCard.tsx             # Card de tarefa (reutilizável)
│   │   ├── KanbanColumn.tsx         # Coluna do Kanban
│   │   └── AnalyticsBlock.tsx       # Bloco de métricas no topo
│   ├── pages/
│   │   └── Dashboard.tsx            # Página principal
│   ├── services/
│   │   └── api.ts                   # Chamada ao BFF
│   ├── types/
│   │   └── task.types.ts            # Contratos de tipos compartilhados
│   └── main.tsx
├── package.json
└── tsconfig.json

README.md
.gitignore
```

**Structure Decision**: Opção 2 (Web Application) — monorepo simples com `backend/` e `frontend/` na raiz. Sem workspace/turborepo para manter simplicidade dentro do prazo de 24h.

## Complexity Tracking

Nenhuma violação dos princípios da constituição identificada. Tabela omitida.
