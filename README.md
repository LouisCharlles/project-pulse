# Project Pulse — Dashboard Executivo ClickUp

Dashboard Kanban em tempo real que consome a API do ClickUp, destaca tarefas críticas automaticamente e entrega uma visão analítica instantânea para gestores.

## Pré-requisitos

- [Node.js 20+](https://nodejs.org/) instalado
- Conta no ClickUp com acesso à lista que deseja monitorar
- Personal API Token do ClickUp

---

## 1. Clone o repositório

```bash
git clone <url-do-repositorio>
cd project-pulse
```

---

## 2. Configure as variáveis de ambiente do backend

```bash
cd backend
cp .env.example .env
```

Abra `backend/.env` e preencha com suas credenciais:

```env
CLICKUP_TOKEN=pk_xxxxxxxxxx    # Seu Personal API Token
CLICKUP_LIST_ID=xxxxxxxxxx     # ID da lista a monitorar
PORT=3001                      # Porta do servidor (padrão: 3001)
```

### Como obter o Personal API Token

1. Acesse sua conta no ClickUp
2. Clique no avatar (canto inferior esquerdo) → **Settings**
3. Vá em **Apps** → copie o **Personal API Token**

### Como obter o ID da Lista

O ID aparece na URL ao acessar a lista no ClickUp:
`https://app.clickup.com/WORKSPACE/v/li/**ESTE_É_O_LIST_ID**`

---

## 3. Suba o backend

```bash
cd backend
npm install
npm run dev
```

O servidor BFF estará disponível em `http://localhost:3001`.
Verifique com: `curl http://localhost:3001/health` → deve retornar `{"status":"ok"}`.

---

## 4. Suba o frontend (em outro terminal)

```bash
cd frontend
npm install
npm run dev
```

Acesse o dashboard em: **http://localhost:5173**

---

## 5. Rode os testes

```bash
cd backend
npm test
```

Saída esperada: **10 testes passando** — cobertura completa da regra de criticidade.

---

## Funcionalidades

| Funcionalidade | Descrição |
|----------------|-----------|
| Painel Kanban | Tarefas distribuídas em To Do, Doing e Done |
| Alertas Críticos | Borda vermelha + badge "⚠ Crítico" para tarefas urgentes ou sem update há +72h |
| Visão Analítica | Total de tarefas, concluídas e críticas no topo da página |
| Filtros | Filtre por nome da tarefa ou responsável em tempo real |

### Regra de criticidade

Uma tarefa é marcada como crítica (`status_critico: true`) quando:

> **prioridade = "urgent"** OU **sem atualização há mais de 72 horas**

---

## Arquitetura

```
Frontend (React/Vite :5173)
    ↓ GET /api/tasks
Backend BFF (Node.js/Express :3001)
    ↓ GET /api/v2/list/{id}/task  + Authorization: token
ClickUp API
```

O token do ClickUp **nunca** é exposto ao frontend — ele fica exclusivamente no `backend/.env`.

---

## Estrutura do projeto

```
backend/
├── src/
│   ├── services/criticality.service.ts   # Motor de criticidade (TDD)
│   ├── routes/tasks.route.ts             # Endpoint BFF
│   ├── middleware/errorHandler.ts        # Tratamento de erros centralizado
│   └── server.ts
├── tests/criticality.service.test.ts     # 10 testes unitários
└── .env.example

frontend/
├── src/
│   ├── components/                       # TaskCard, KanbanColumn, AnalyticsBlock, FilterBar
│   ├── pages/Dashboard.tsx               # Página principal
│   └── services/api.ts
└── index.html
```
