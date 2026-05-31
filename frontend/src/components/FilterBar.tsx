interface Props {
  filterName: string;
  filterAssignee: string;
  onNameChange: (value: string) => void;
  onAssigneeChange: (value: string) => void;
}

const inputStyle: React.CSSProperties = {
  padding: '8px 12px',
  borderRadius: 6,
  border: '1px solid #e2e8f0',
  fontSize: 13,
  color: '#2d3748',
  width: 220,
  outline: 'none',
};

export function FilterBar({ filterName, filterAssignee, onNameChange, onAssigneeChange }: Props) {
  return (
    <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
      <input
        type="text"
        placeholder="🔍 Filtrar por tarefa..."
        value={filterName}
        onChange={(e) => onNameChange(e.target.value)}
        style={inputStyle}
      />
      <input
        type="text"
        placeholder="👤 Filtrar por responsável..."
        value={filterAssignee}
        onChange={(e) => onAssigneeChange(e.target.value)}
        style={inputStyle}
      />
    </div>
  );
}
