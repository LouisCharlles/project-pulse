# BFF API Contract

**Base URL (local)**: `http://localhost:3001`

---

## GET /api/tasks

Retorna todas as tarefas da lista ClickUp configurada, com o campo `status_critico` calculado.

### Request

```
GET /api/tasks
Headers: none required (autenticação é interna ao BFF)
```

### Response — 200 OK

```json
{
  "tasks": [
    {
      "id": "abc123",
      "name": "Revisar proposta comercial",
      "kanban_status": "doing",
      "priority": "urgent",
      "date_updated": "1717027200000",
      "status_critico": true,
      "assignees": [
        {
          "id": 1001,
          "username": "Ana Lima",
          "email": "ana@empresa.com"
        }
      ]
    }
  ]
}
```

### Response — 401 Unauthorized

```json
{
  "error": "ClickUp token inválido ou expirado",
  "code": "INVALID_TOKEN"
}
```

### Response — 429 Too Many Requests

```json
{
  "error": "Rate limit da API ClickUp atingido. Tente novamente em instantes.",
  "code": "RATE_LIMIT"
}
```

### Response — 503 Service Unavailable

```json
{
  "error": "Serviço ClickUp indisponível. Verifique sua conexão.",
  "code": "SERVICE_UNAVAILABLE"
}
```

---

## GET /health

Endpoint de verificação de saúde do servidor BFF.

### Response — 200 OK

```json
{ "status": "ok" }
```
