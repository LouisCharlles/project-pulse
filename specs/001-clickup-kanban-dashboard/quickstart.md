# Quickstart: ClickUp Kanban Dashboard

## Pré-requisitos

- Node.js 20+ instalado
- Token de API do ClickUp (Personal API Token)
- ID da lista do ClickUp que deseja monitorar

## Setup do Backend

```bash
cd backend
cp .env.example .env
# Edite .env com suas credenciais (ver seção abaixo)
npm install
npm run dev        # Servidor na porta 3001
```

### Variáveis de ambiente (backend/.env)

```env
CLICKUP_TOKEN=pk_xxxxxxxxxx   # Seu Personal API Token do ClickUp
CLICKUP_LIST_ID=xxxxxxxxxx    # ID da lista a monitorar
PORT=3001                     # Porta do servidor BFF (opcional)
```

## Setup do Frontend

```bash
cd frontend
npm install
npm run dev        # Dashboard na porta 5173
```

Acesse: `http://localhost:5173`

## Rodando os testes

```bash
cd backend
npm test           # Executa suíte TDD da regra de criticidade
```

## Estrutura de pastas

```
backend/   → BFF Node.js/Express + lógica de criticidade + testes
frontend/  → Dashboard React/Vite
```

## Onde encontrar o Personal API Token do ClickUp

1. Acesse sua conta no ClickUp
2. Clique no avatar (canto inferior esquerdo) → **Settings**
3. Navegue para **Apps**
4. Copie o **Personal API Token**

## Onde encontrar o ID da Lista

O ID da lista aparece na URL do ClickUp ao acessar a lista:
`https://app.clickup.com/WORKSPACE/v/li/**LIST_ID**`

Ou use a API: `GET https://api.clickup.com/api/v2/space/{space_id}/list`
