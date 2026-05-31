# Data Model: ClickUp Kanban Dashboard

**Date**: 2026-05-31 | **Branch**: `001-clickup-kanban-dashboard`

## Entities

### ClickUpTask (Raw — vindo da API do ClickUp)

Representa o payload bruto retornado pelo endpoint `GET /list/{list_id}/task`.

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `id` | string | Identificador único da tarefa |
| `name` | string | Nome/título da tarefa |
| `status.status` | string | Status textual (ex: "to do", "in progress") |
| `priority.priority` | string \| null | Prioridade: "urgent", "high", "normal", "low" ou null |
| `date_updated` | string | Timestamp Unix em milissegundos |
| `assignees` | Assignee[] | Lista de responsáveis |

### Assignee

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `id` | number | ID do usuário no ClickUp |
| `username` | string | Nome de exibição |
| `email` | string | E-mail do usuário |

### ProcessedTask (Processada — entregue pelo BFF ao frontend)

Representa a tarefa após processamento pelo motor de criticidade do backend.

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `id` | string | Identificador único |
| `name` | string | Nome da tarefa |
| `kanban_status` | "todo" \| "doing" \| "done" | Status mapeado para colunas Kanban |
| `priority` | string \| null | Prioridade original do ClickUp |
| `date_updated` | string | Timestamp original (ms) |
| `assignees` | Assignee[] | Lista de responsáveis |
| `status_critico` | boolean | `true` se urgente OU sem update há >72h |

### AnalyticsSummary (Calculado — derivado do array de ProcessedTask)

Agregado calculado no frontend a partir das tarefas recebidas.

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `total` | number | Total de tarefas na lista |
| `completed` | number | Tarefas com `kanban_status === "done"` |
| `critical` | number | Tarefas com `status_critico === true` |

## Transformações

```
ClickUpTask[]
  → [criticality.service] → ProcessedTask[] (com status_critico injetado)
  → [BFF /api/tasks] → JSON response ao frontend
  → [Dashboard.tsx] → AnalyticsSummary (derivado) + agrupamento por kanban_status
```

## Regras de Validação

- `status_critico`: `priority === "urgent" || (Date.now() - Number(date_updated)) > 259_200_000`
- `kanban_status`: mapeado por palavras-chave case-insensitive (ver research.md §3)
- `date_updated` ausente/inválido: `status_critico = true` (safe default)
- `priority` null: não contribui para criticidade por prioridade
