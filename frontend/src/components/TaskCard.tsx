import { ProcessedTask } from '../types/task.types';

interface Props {
  task: ProcessedTask;
}

function formatDate(timestamp: string): string {
  const ms = Number(timestamp);
  if (!ms) return '—';
  return new Date(ms).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export function TaskCard({ task }: Props) {
  const cardStyle: React.CSSProperties = task.status_critico
    ? { borderLeft: '4px solid #e53e3e', background: '#fff5f5' }
    : { borderLeft: '4px solid #e2e8f0', background: '#fff' };

  return (
    <div
      style={{
        ...cardStyle,
        borderRadius: 6,
        padding: '12px 14px',
        marginBottom: 10,
        boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
      }}
    >
      {task.status_critico && (
        <span
          style={{
            display: 'inline-block',
            background: '#e53e3e',
            color: '#fff',
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: 1,
            padding: '2px 6px',
            borderRadius: 3,
            marginBottom: 6,
            textTransform: 'uppercase',
          }}
        >
          ⚠ Crítico
        </span>
      )}
      <p style={{ margin: '0 0 6px', fontWeight: 600, fontSize: 14, color: '#1a202c' }}>
        {task.name}
      </p>
      {task.assignees.length > 0 && (
        <p style={{ margin: '0 0 4px', fontSize: 12, color: '#4a5568' }}>
          👤 {task.assignees.map((a) => a.username).join(', ')}
        </p>
      )}
      <p style={{ margin: 0, fontSize: 11, color: '#718096' }}>
        Atualizado: {formatDate(task.date_updated)}
      </p>
    </div>
  );
}
