import { Router, Request, Response, NextFunction } from 'express';
import axios from 'axios';
import { ClickUpApiResponse } from '../types/clickup.types';
import { processTasks } from '../services/criticality.service';

export const tasksRouter = Router();

tasksRouter.get('/tasks', (req: Request, res: Response, next: NextFunction) => {
  const token = process.env.CLICKUP_TOKEN;
  const listId = process.env.CLICKUP_LIST_ID;

  if (!token || !listId) {
    console.error('[BFF] CLICKUP_TOKEN ou CLICKUP_LIST_ID não configurados');
    res.status(500).json({ error: 'Configuração do servidor incompleta', code: 'MISSING_CONFIG' });
    return;
  }

  axios
    .get<ClickUpApiResponse>(`https://api.clickup.com/api/v2/list/${listId}/task?include_closed=true`, {
      headers: { Authorization: token },
      params: { page: 0 },
    })
    .then((response) => {
      const tasks = processTasks(response.data.tasks);
      res.json({ tasks });
    })
    .catch(next);
});
