// draggableNode.js

export const DraggableNode = ({ type, label, icon, color }) => {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType }));
    event.dataTransfer.effectAllowed = 'move';
    event.target.style.opacity = '0.7';
  };

  return (
    <div
      className={type}
      onDragStart={(e) => onDragStart(e, type)}
      onDragEnd={(e) => { e.target.style.opacity = '1'; }}
      draggable
      style={{
        cursor: 'grab',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: '7px 14px',
        borderRadius: '8px',
        background: '#1e293b',
        border: `1px solid ${color || '#334155'}`,
        color: '#e2e8f0',
        fontSize: '12px',
        fontWeight: '600',
        userSelect: 'none',
        transition: 'background 0.15s, transform 0.1s',
        whiteSpace: 'nowrap',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.background = '#334155'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = '#1e293b'; e.currentTarget.style.transform = 'translateY(0)'; }}
    >
      {icon && <span>{icon}</span>}
      <span>{label}</span>
    </div>
  );
};
