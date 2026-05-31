import { ClickUpTask, KanbanStatus, ProcessedTask } from '../types/clickup.types';

const SEVENTY_TWO_HOURS_MS = 72 * 60 * 60 * 1000;

const STATUS_MAP: Record<string, KanbanStatus> = {
  'to do': 'todo',
  open: 'todo',
  backlog: 'todo',
  'in progress': 'doing',
  doing: 'doing',
  'em andamento': 'doing',
  complete: 'done',
  done: 'done',
  closed: 'done',
  concluído: 'done',
  concluido: 'done',
};

function mapKanbanStatus(rawStatus: string): KanbanStatus {
  return STATUS_MAP[rawStatus.toLowerCase()] ?? 'todo';
}

function isCritical(task: ClickUpTask): boolean {
  if (task.priority?.priority === 'urgent') return true;

  const updated = Number(task.date_updated);
  if (!updated || isNaN(updated)) return true;

  return Date.now() - updated > SEVENTY_TWO_HOURS_MS;
}

export function processTasks(tasks: ClickUpTask[]): ProcessedTask[] {
  return tasks.map((task) => ({
    id: task.id,
    name: task.name,
    kanban_status: mapKanbanStatus(task.status.status),
    priority: task.priority?.priority ?? null,
    date_updated: task.date_updated,
    assignees: task.assignees,
    status_critico: isCritical(task),
  }));
}
