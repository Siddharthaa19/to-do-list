import React from 'react';
import { CheckSquare, ListTodo, Clock } from 'lucide-react';

const TABS = [
  { key: 'all',       label: 'All',       Icon: ListTodo    },
  { key: 'active',    label: 'Active',    Icon: Clock       },
  { key: 'completed', label: 'Completed', Icon: CheckSquare },
];

export default function FilterBar({ filter, setFilter, counts }) {
  return (
    <div className="filter-bar">
      {TABS.map(({ key, label, Icon }) => (
        <button
          key={key}
          className={`filter-tab ${filter === key ? 'active' : ''}`}
          onClick={() => setFilter(key)}
          aria-pressed={filter === key}
          id={`filter-${key}`}
        >
          <Icon size={14} />
          {label}
          <span className="filter-count">{counts[key]}</span>
        </button>
      ))}
    </div>
  );
}
