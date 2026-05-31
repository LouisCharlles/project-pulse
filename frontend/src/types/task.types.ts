export type KanbanStatus = 'todo' | 'doing' | 'done';

export interface Assignee {
  id: number;
  username: string;
  email: string;
}

export interface ProcessedTask {
  id: string;
  name: string;
  kanban_status: KanbanStatus;
  priority: string | null;
  date_updated: string;
  assignees: Assignee[];
  status_critico: boolean;
}

export interface AnalyticsSummary {
  total: number;
  completed: number;
  critical: number;
}
