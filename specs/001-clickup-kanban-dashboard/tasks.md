# Tasks: ClickUp Kanban Dashboard

**Input**: Design documents from `specs/001-clickup-kanban-dashboard/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/bff-api.md

**Organization**: Tarefas agrupadas por User Story para entrega incremental e testável independentemente.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Pode rodar em paralelo (arquivos diferentes, sem dependências não resolvidas)
- **[Story]**: User Story correspondente (US1–US4)

---

## Phase 1: Setup (Infraestrutura Compartilhada)

**Purpose**: Inicialização dos dois projetos (backend e frontend) com TypeScript, dependências e variáveis de ambiente.

- [x] T001 Criar estrutura de pastas raiz: `backend/`, `frontend/`, `.gitignore`, `README.md`
- [x] T002 [P] Inicializar projeto backend: `backend/package.json` com `express`, `axios`, `dotenv`, `typescript`, `ts-node`, `@types/*`
- [x] T003 [P] Inicializar projeto frontend: `frontend/package.json` com `react`, `react-dom`, `typescript`, `vite`, `@vitejs/plugin-react`, `axios`
- [x] T004 [P] Criar `backend/tsconfig.json` com `strict: true`, target ES2020, module CommonJS
- [x] T005 [P] Criar `frontend/tsconfig.json` com `strict: true`, target ESNext, JSX react-jsx
- [x] T006 Criar `backend/.env.example` com `CLICKUP_TOKEN=`, `CLICKUP_LIST_ID=`, `PORT=3001`
- [x] T007 Criar `backend/.env` (ignorado pelo git) com valores reais de desenvolvimento
- [x] T008 Atualizar `.gitignore` para incluir `backend/.env`, `node_modules/`, `dist/`

**Checkpoint**: Ambos os projetos inicializam sem erros (`npm install` bem-sucedido nos dois)

---

## Phase 2: Foundational (Pré-requisitos Bloqueantes)

**Purpose**: Tipos TypeScript compartilhados, estrutura Express base e configuração de testes — DEVE ser concluída antes de qualquer User Story.

**⚠️ CRÍTICO**: Nenhuma User Story pode começar até esta fase ser completada.

- [x] T009 [P] Criar tipos TypeScript do domínio em `backend/src/types/clickup.types.ts` (interfaces: `ClickUpTask`, `ClickUpAssignee`, `ProcessedTask`, `ClickUpApiResponse`)
- [x] T010 [P] Criar tipos TypeScript do frontend em `frontend/src/types/task.types.ts` (interfaces: `ProcessedTask`, `Assignee`, `AnalyticsSummary`, `KanbanStatus`)
- [x] T011 Criar servidor Express base em `backend/src/server.ts` com middleware de CORS, JSON parser e rota de health check `GET /health`
- [x] T012 Criar middleware de erro centralizado em `backend/src/middleware/errorHandler.ts` (captura erros Axios do ClickUp e retorna HTTP 401/429/503 com JSON estruturado)
- [x] T013 Configurar Jest + ts-jest em `backend/package.json` e criar `backend/jest.config.ts`

**Checkpoint**: `npm run dev` (backend) sobe na porta 3001; `GET /health` retorna `{ status: "ok" }`

---

## Phase 3: User Story 1 — Painel Kanban com Tarefas (Priority: P1) 🎯 MVP

**Goal**: Gestor acessa o dashboard e vê todas as tarefas do ClickUp distribuídas nas colunas To Do, Doing e Done.

**Independent Test**: Abrir `http://localhost:5173` e verificar que os cards aparecem nas colunas corretas com nome, responsável e data visíveis.

### TDD — Regra de Criticidade (conforme spec.md)

> **Escrever testes ANTES da implementação; garantir que FALHAM primeiro**

- [x] T014 [P] [US1] Criar suíte de testes TDD em `backend/tests/criticality.service.test.ts` com 4 cenários: tarefa normal → `false`, tarefa urgente → `true`, tarefa atrasada (+72h) → `true`, tarefa urgente+atrasada → `true`

### Implementação — Backend

- [x] T015 [US1] Implementar `backend/src/services/criticality.service.ts` — função pura `processTasks(tasks: ClickUpTask[]): ProcessedTask[]` que injeta `status_critico` e mapeia `kanban_status` (faz T014 passar)
- [x] T016 [US1] Implementar rota BFF em `backend/src/routes/tasks.route.ts` — `GET /api/tasks` faz chamada autenticada ao ClickUp, passa pelo `criticality.service` e retorna `ProcessedTask[]`
- [x] T017 [US1] Registrar rota em `backend/src/server.ts` e configurar `CLICKUP_TOKEN`/`CLICKUP_LIST_ID` via `dotenv`

### Implementação — Frontend

- [x] T018 [P] [US1] Criar serviço de API em `frontend/src/services/api.ts` — função `fetchTasks(): Promise<ProcessedTask[]>` que chama `GET http://localhost:3001/api/tasks`
- [x] T019 [US1] Criar componente `frontend/src/components/TaskCard.tsx` — exibe nome, responsável(is) e `date_updated` formatado; aceita prop `task: ProcessedTask`
- [x] T020 [US1] Criar componente `frontend/src/components/KanbanColumn.tsx` — recebe `title: string` e `tasks: ProcessedTask[]`; renderiza lista de `TaskCard`
- [x] T021 [US1] Criar página `frontend/src/pages/Dashboard.tsx` — carrega tarefas via `fetchTasks()`, agrupa por `kanban_status`, renderiza três `KanbanColumn` (To Do, Doing, Done)
- [x] T022 [US1] Conectar `Dashboard.tsx` em `frontend/src/main.tsx` como rota raiz

**Checkpoint**: `npm test` (backend) passa nos 4 cenários TDD; dashboard exibe tarefas reais do ClickUp nas colunas corretas.

---

## Phase 4: User Story 2 — Alertas Visuais de Criticidade (Priority: P2)

**Goal**: Cards com `status_critico: true` recebem marcação visual distinta (borda vermelha + badge "CRÍTICO").

**Independent Test**: Inserir tarefa urgente no ClickUp → recarregar dashboard → verificar que o card exibe borda vermelha e badge de alerta.

- [x] T023 [US2] Adicionar estilo condicional de criticidade em `frontend/src/components/TaskCard.tsx` — borda esquerda vermelha (`border-left: 4px solid #e53e3e`) e badge "CRÍTICO" quando `task.status_critico === true`
- [x] T024 [P] [US2] Criar arquivo de estilos `frontend/src/components/TaskCard.module.css` (ou inline styles) com classes `card`, `card--critical`, `badge-critical`

**Checkpoint**: Cards críticos têm aparência visivelmente diferente dos não-críticos ao bater o olho.

---

## Phase 5: User Story 3 — Bloco de Métricas Analíticas (Priority: P3)

**Goal**: Bloco numérico no topo do dashboard exibe Total de Tarefas, Tarefas Concluídas e Tarefas Críticas.

**Independent Test**: Contar manualmente os cards e verificar que os números do bloco analítico correspondem exatamente.

- [x] T025 [US3] Criar componente `frontend/src/components/AnalyticsBlock.tsx` — recebe `summary: AnalyticsSummary` e renderiza três métricas: Total, Concluídas, Críticas
- [x] T026 [US3] Calcular `AnalyticsSummary` em `frontend/src/pages/Dashboard.tsx` a partir do array de tarefas e passar para `AnalyticsBlock`

**Checkpoint**: Bloco analítico no topo exibe números corretos e atualiza ao recarregar.

---

## Phase 6: User Story 4 — Filtros de Texto (Priority: P4)

**Goal**: Gestor filtra cards por nome da tarefa ou responsável em tempo real.

**Independent Test**: Digitar nome parcial de um responsável e verificar que apenas seus cards são exibidos.

- [x] T027 [US4] Adicionar estados de filtro (`filterName`, `filterAssignee`) em `frontend/src/pages/Dashboard.tsx` com lógica de filtragem antes do agrupamento por coluna
- [x] T028 [P] [US4] Criar componente `frontend/src/components/FilterBar.tsx` — dois inputs de texto (Filtrar por tarefa, Filtrar por responsável) que disparam callbacks onChange
- [x] T029 [US4] Integrar `FilterBar` em `Dashboard.tsx` conectando os estados de filtro

**Checkpoint**: Filtros reduzem os cards exibidos em tempo real sem recarregar a página.

---

## Phase 7: Polish & Entrega Corporativa

**Purpose**: Tratamento de erros no frontend, README irretocável e validação do quickstart.

- [x] T030 [P] Adicionar tratamento de estado de erro e loading em `frontend/src/pages/Dashboard.tsx` — exibir mensagem amigável quando o BFF retorna erro (token inválido, rede etc.)
- [x] T031 [P] Adicionar log explícito de erros no backend em `backend/src/routes/tasks.route.ts` — garantir que erros do Axios são propagados para o `errorHandler` sem `try/catch` vazio
- [x] T032 Preencher `README.md` na raiz com: descrição do projeto, pré-requisitos, instruções de clone, configuração do `.env`, comandos para subir backend e frontend, como rodar os testes
- [x] T033 Validar `quickstart.md` executando o fluxo completo do zero em ambiente limpo e corrigindo divergências

**Checkpoint**: Seguindo apenas o `README.md`, qualquer desenvolvedor consegue subir o projeto e ver o dashboard funcionando.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Sem dependências — começa imediatamente
- **Foundational (Phase 2)**: Depende de Phase 1 — **bloqueia todas as User Stories**
- **US1 (Phase 3)**: Depende de Phase 2 — MVP completo
- **US2 (Phase 4)**: Depende de Phase 3 (usa `TaskCard` criado em T019)
- **US3 (Phase 5)**: Depende de Phase 3 (usa dados de `Dashboard.tsx`)
- **US4 (Phase 6)**: Depende de Phase 3 (modifica `Dashboard.tsx`)
- **Polish (Phase 7)**: Depende de todas as User Stories desejadas

### User Story Dependencies

- **US1 (P1)**: Sem dependências de outras stories — entrega MVP completo
- **US2 (P2)**: Depende de US1 (estende `TaskCard.tsx`)
- **US3 (P3)**: Depende de US1 (estende `Dashboard.tsx`)
- **US4 (P4)**: Depende de US1 (estende `Dashboard.tsx`)
- US2, US3 e US4 podem ser desenvolvidas em paralelo após US1 concluída

### Parallel Opportunities

- T002, T003, T004, T005 podem rodar em paralelo (projetos independentes)
- T009, T010 podem rodar em paralelo (arquivos diferentes)
- T014, T018 podem rodar em paralelo (test file e serviço frontend — arquivos independentes)
- T023, T024 podem rodar em paralelo (estilos e lógica condicional)
- T030, T031, T032 podem rodar em paralelo na fase de polish

---

## Parallel Example: User Story 1

```bash
# Após Phase 2 completa, iniciar em paralelo:
Task T014: "Criar suíte TDD em backend/tests/criticality.service.test.ts"
Task T018: "Criar serviço frontend/src/services/api.ts"

# Após T014 (testes falhando conforme esperado):
Task T015: "Implementar criticality.service.ts (faz T014 passar)"

# Após T015:
Task T016: "Implementar tasks.route.ts"
Task T019: "Criar TaskCard.tsx"  ← pode rodar em paralelo com T016
```

---

## Implementation Strategy

### MVP First (User Story 1 — Kanban Funcional)

1. Completar Phase 1: Setup
2. Completar Phase 2: Foundational (tipos + Express base + Jest)
3. Completar Phase 3: US1 (TDD criticidade + BFF + Kanban React)
4. **PARAR E VALIDAR**: Dashboard exibe tarefas reais; testes passam
5. Demonstrável para liderança neste ponto

### Entrega Incremental (ordem recomendada)

1. Setup + Foundational → base pronta
2. US1 → Kanban funcional com criticidade (MVP demonstrável)
3. US2 → Alertas visuais (impacto visual imediato para gestor)
4. US3 → Bloco analítico (visão executiva no topo)
5. US4 → Filtros (refinamento de usabilidade)
6. Polish → README + tratamento de erros

---

## Notes

- TDD é mandatório para `criticality.service.ts` (4 cenários obrigatórios)
- `[P]` = arquivos diferentes, sem dependências não resolvidas
- Token do ClickUp NUNCA deve aparecer em código ou no frontend
- Erros do Axios devem ser propagados — sem `try/catch` vazios
- Commitar após cada phase ou grupo lógico
- Parar em qualquer checkpoint para validar independentemente
