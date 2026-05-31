export interface ClickUpAssignee {
  id: number;
  username: string;
  email: string;
}

export interface ClickUpPriority {
  priority: string | null;
}

export interface ClickUpStatus {
  status: string;
}

export interface ClickUpTask {
  id: string;
  name: string;
  status: ClickUpStatus;
  priority: ClickUpPriority | null;
  date_updated: string;
  assignees: ClickUpAssignee[];
}

export interface ClickUpApiResponse {
  tasks: ClickUpTask[];
}

export type KanbanStatus = 'todo' | 'doing' | 'done';

export interface ProcessedTask {
  id: string;
  name: string;
  kanban_status: KanbanStatus;
  priority: string | null;
  date_updated: string;
  assignees: ClickUpAssignee[];
  status_critico: boolean;
}
