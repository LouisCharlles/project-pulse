import { ProcessedTask } from '../types/task.types';
import { TaskCard } from './TaskCard';

interface Props {
  title: string;
  tasks: ProcessedTask[];
  accentColor?: string;
}

export function KanbanColumn({ title, tasks, accentColor = '#4a5568' }: Props) {
  return (
    <div
      style={{
        flex: 1,
        minWidth: 280,
        maxWidth: 380,
        background: '#f7fafc',
        borderRadius: 8,
        padding: 16,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 14, gap: 8 }}>
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: '50%',
            background: accentColor,
            flexShrink: 0,
          }}
        />
        <h2 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#2d3748', textTransform: 'uppercase', letterSpacing: 1 }}>
          {title}
        </h2>
        <span
          style={{
            marginLeft: 'auto',
            background: '#e2e8f0',
            color: '#4a5568',
            borderRadius: 12,
            padding: '2px 8px',
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          {tasks.length}
        </span>
      </div>
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {tasks.length === 0 ? (
          <p style={{ color: '#a0aec0', fontSize: 13, textAlign: 'center', marginTop: 24 }}>
            Nenhuma tarefa
          </p>
        ) : (
          tasks.map((task) => <TaskCard key={task.id} task={task} />)
        )}
      </div>
    </div>
  );
}
