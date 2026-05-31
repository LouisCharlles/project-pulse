import { AnalyticsSummary } from '../types/task.types';

interface Props {
  summary: AnalyticsSummary;
}

interface MetricCardProps {
  label: string;
  value: number;
  color: string;
}

function MetricCard({ label, value, color }: MetricCardProps) {
  return (
    <div
      style={{
        flex: 1,
        background: '#fff',
        borderRadius: 8,
        padding: '16px 20px',
        borderTop: `4px solid ${color}`,
        boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
        textAlign: 'center',
      }}
    >
      <p style={{ margin: '0 0 4px', fontSize: 28, fontWeight: 800, color: '#1a202c' }}>{value}</p>
      <p style={{ margin: 0, fontSize: 12, fontWeight: 600, color: '#718096', textTransform: 'uppercase', letterSpacing: 1 }}>
        {label}
      </p>
    </div>
  );
}

export function AnalyticsBlock({ summary }: Props) {
  return (
    <div style={{ display: 'flex', gap: 16, marginBottom: 28 }}>
      <MetricCard label="Total de Tarefas" value={summary.total} color="#4299e1" />
      <MetricCard label="Concluídas" value={summary.completed} color="#48bb78" />
      <MetricCard label="Críticas" value={summary.critical} color="#e53e3e" />
    </div>
  );
}
