import { processTasks } from '../src/services/criticality.service';
import { ClickUpTask } from '../src/types/clickup.types';

const NOW = Date.now();
const SEVENTY_TWO_HOURS_MS = 72 * 60 * 60 * 1000;

function makeTask(overrides: Partial<ClickUpTask>): ClickUpTask {
  return {
    id: 'task-001',
    name: 'Tarefa de Teste',
    status: { status: 'in progress' },
    priority: { priority: 'normal' },
    date_updated: String(NOW - 1000),
    assignees: [],
    ...overrides,
  };
}

describe('processTasks — regra de status_critico', () => {
  it('Cenário 1: tarefa normal (prioridade normal, atualizada recentemente) → status_critico false', () => {
    const task = makeTask({
      priority: { priority: 'normal' },
      date_updated: String(NOW - 1000),
    });
    const [result] = processTasks([task]);
    expect(result.status_critico).toBe(false);
  });

  it('Cenário 2: tarefa urgente (prioridade urgent, atualizada recentemente) → status_critico true', () => {
    const task = makeTask({
      priority: { priority: 'urgent' },
      date_updated: String(NOW - 1000),
    });
    const [result] = processTasks([task]);
    expect(result.status_critico).toBe(true);
  });

  it('Cenário 3: tarefa atrasada (prioridade normal, sem update há mais de 72h) → status_critico true', () => {
    const task = makeTask({
      priority: { priority: 'normal' },
      date_updated: String(NOW - SEVENTY_TWO_HOURS_MS - 1),
    });
    const [result] = processTasks([task]);
    expect(result.status_critico).toBe(true);
  });

  it('Cenário 4: tarefa urgente e atrasada → status_critico true', () => {
    const task = makeTask({
      priority: { priority: 'urgent' },
      date_updated: String(NOW - SEVENTY_TWO_HOURS_MS - 1),
    });
    const [result] = processTasks([task]);
    expect(result.status_critico).toBe(true);
  });

  it('Edge: date_updated ausente → status_critico true (safe default)', () => {
    const task = makeTask({ date_updated: '' });
    const [result] = processTasks([task]);
    expect(result.status_critico).toBe(true);
  });

  it('Edge: priority null → critério de prioridade não ativa criticidade', () => {
    const task = makeTask({
      priority: null,
      date_updated: String(NOW - 1000),
    });
    const [result] = processTasks([task]);
    expect(result.status_critico).toBe(false);
  });
});

describe('processTasks — mapeamento de kanban_status', () => {
  it('status "to do" → kanban_status "todo"', () => {
    const [result] = processTasks([makeTask({ status: { status: 'to do' } })]);
    expect(result.kanban_status).toBe('todo');
  });

  it('status "in progress" → kanban_status "doing"', () => {
    const [result] = processTasks([makeTask({ status: { status: 'in progress' } })]);
    expect(result.kanban_status).toBe('doing');
  });

  it('status "complete" → kanban_status "done"', () => {
    const [result] = processTasks([makeTask({ status: { status: 'complete' } })]);
    expect(result.kanban_status).toBe('done');
  });

  it('status desconhecido → kanban_status "todo" (fallback)', () => {
    const [result] = processTasks([makeTask({ status: { status: 'revisao' } })]);
    expect(result.kanban_status).toBe('todo');
  });
});
