import { useEffect, useState } from 'react';
import { ProcessedTask, AnalyticsSummary } from '../types/task.types';
import { fetchTasks } from '../services/api';
import { AnalyticsBlock } from '../components/AnalyticsBlock';
import { FilterBar } from '../components/FilterBar';
import { KanbanColumn } from '../components/KanbanColumn';

function computeSummary(tasks: ProcessedTask[]): AnalyticsSummary {
  return {
    total: tasks.length,
    completed: tasks.filter((t) => t.kanban_status === 'done').length,
    critical: tasks.filter((t) => t.status_critico).length,
  };
}

function applyFilters(tasks: ProcessedTask[], name: string, assignee: string): ProcessedTask[] {
  const nameLower = name.toLowerCase();
  const assigneeLower = assignee.toLowerCase();
  return tasks.filter((task) => {
    const matchName = !nameLower || task.name.toLowerCase().includes(nameLower);
    const matchAssignee =
      !assigneeLower ||
      task.assignees.some((a) => a.username.toLowerCase().includes(assigneeLower));
    return matchName && matchAssignee;
  });
}

export function Dashboard() {
  const [tasks, setTasks] = useState<ProcessedTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterName, setFilterName] = useState('');
  const [filterAssignee, setFilterAssignee] = useState('');

  useEffect(() => {
    fetchTasks()
      .then(setTasks)
      .catch((err) => {
        console.error('[Dashboard] Falha ao carregar tarefas:', err);
        setError(
          err?.response?.data?.error ?? 'Não foi possível carregar as tarefas. Verifique o servidor.'
        );
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered = applyFilters(tasks, filterName, filterAssignee);
  const summary = computeSummary(tasks);

  const todo = filtered.filter((t) => t.kanban_status === 'todo');
  const doing = filtered.filter((t) => t.kanban_status === 'doing');
  const done = filtered.filter((t) => t.kanban_status === 'done');

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <p style={{ color: '#718096', fontSize: 16 }}>Carregando tarefas...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{
          background: '#fff5f5',
          border: '1px solid #feb2b2',
          borderRadius: 8,
          padding: '20px 24px',
          margin: '40px auto',
          maxWidth: 500,
          textAlign: 'center',
        }}
      >
        <p style={{ color: '#c53030', fontWeight: 600, margin: '0 0 8px' }}>⚠ Erro ao carregar dados</p>
        <p style={{ color: '#742a2a', margin: 0, fontSize: 14 }}>{error}</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '28px 32px', maxWidth: 1280, margin: '0 auto' }}>
      <h1 style={{ margin: '0 0 24px', fontSize: 22, fontWeight: 800, color: '#1a202c' }}>
        Project Pulse — Dashboard Executivo
      </h1>

      <AnalyticsBlock summary={summary} />

      <FilterBar
        filterName={filterName}
        filterAssignee={filterAssignee}
        onNameChange={setFilterName}
        onAssigneeChange={setFilterAssignee}
      />

      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <KanbanColumn title="To Do" tasks={todo} accentColor="#a0aec0" />
        <KanbanColumn title="Doing" tasks={doing} accentColor="#ed8936" />
        <KanbanColumn title="Done" tasks={done} accentColor="#48bb78" />
      </div>
    </div>
  );
}
