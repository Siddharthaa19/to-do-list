import React from 'react';
import { Trash2, Check } from 'lucide-react';

const PRIORITY_CONFIG = {
  urgent: { label: 'Urgent', class: 'badge-urgent', dot: '🔴' },
  high:   { label: 'High',   class: 'badge-high',   dot: '🟠' },
  medium: { label: 'Medium', class: 'badge-medium',  dot: '🔵' },
  low:    { label: 'Low',    class: 'badge-low',     dot: '🟢' },
};

export default function TodoItem({ task, onToggle, onDelete }) {
  const pc = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.medium;

  return (
    <div className={`task-item glass-panel ${task.completed ? 'completed' : ''}`}>
      {/* Checkbox */}
      <div
        className={`task-checkbox ${task.completed ? 'checked' : ''}`}
        onClick={() => onToggle(task.id)}
        role="checkbox"
        aria-checked={task.completed}
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onToggle(task.id)}
      >
        {task.completed && <Check size={13} color="#fff" strokeWidth={3} />}
      </div>

      {/* Content */}
      <div className="task-content">
        <div className={`task-title ${task.completed ? 'done' : ''}`}>
          {task.title}
        </div>
        {task.description && (
          <div className="task-desc">{task.description}</div>
        )}
        <div className="task-meta">
          <span className={`badge ${pc.class}`}>
            {pc.dot} {pc.label}
          </span>
          <span style={{ fontSize: '11px', color: 'var(--color-muted)' }}>
            {new Date(task.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
        </div>
      </div>

      {/* Delete */}
      <button
        className="task-delete"
        onClick={() => onDelete(task.id)}
        aria-label="Delete task"
        title="Delete task"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}
