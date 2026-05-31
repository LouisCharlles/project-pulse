import { Request, Response, NextFunction } from 'express';
import { AxiosError } from 'axios';

interface AppError extends Error {
  statusCode?: number;
  code?: string;
}

export function errorHandler(
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AxiosError) {
    const status = err.response?.status;

    if (status === 401) {
      console.error('[BFF] ClickUp token inválido ou expirado:', err.message);
      res.status(401).json({ error: 'ClickUp token inválido ou expirado', code: 'INVALID_TOKEN' });
      return;
    }

    if (status === 429) {
      console.error('[BFF] Rate limit da API ClickUp atingido:', err.message);
      res.status(429).json({ error: 'Rate limit da API ClickUp atingido. Tente novamente em instantes.', code: 'RATE_LIMIT' });
      return;
    }

    console.error('[BFF] Falha na comunicação com o ClickUp:', err.message, err.code);
    res.status(503).json({ error: 'Serviço ClickUp indisponível. Verifique sua conexão.', code: 'SERVICE_UNAVAILABLE' });
    return;
  }

  console.error('[BFF] Erro interno:', err.message, err.stack);
  res.status(500).json({ error: 'Erro interno do servidor', code: 'INTERNAL_ERROR' });
}
