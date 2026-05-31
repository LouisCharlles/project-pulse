import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { tasksRouter } from './routes/tasks.route';
import { errorHandler } from './middleware/errorHandler';

const app = express();
const PORT = process.env.PORT ?? 3001;

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api', tasksRouter);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`[BFF] Servidor rodando em http://localhost:${PORT}`);
});

export { app };
