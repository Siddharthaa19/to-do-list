import React, { useState, useEffect, useMemo } from 'react';
import { Plus, Sparkles, Trash } from 'lucide-react';
import TodoItem from './components/TodoItem';
import FilterBar from './components/FilterBar';
import './index.css';

const STORAGE_KEY = 'stayops_todos';

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [priority, setPriority] = useState('medium');
  const [filter, setFilter] = useState('all');

  // Persist
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // Filtered tasks
  const filteredTasks = useMemo(() => {
    if (filter === 'active') return tasks.filter(t => !t.completed);
    if (filter === 'completed') return tasks.filter(t => t.completed);
    return tasks;
  }, [tasks, filter]);

  const counts = useMemo(() => ({
    all: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length,
  }), [tasks]);

  function addTask(e) {
    e.preventDefault();
    if (!title.trim()) return;
    setTasks(prev => [{
      id: generateId(),
      title: title.trim(),
      description: desc.trim(),
      priority,
      completed: false,
      createdAt: Date.now(),
    }, ...prev]);
    setTitle('');
    setDesc('');
    setPriority('medium');
  }

  function toggleTask(id) {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }

  function deleteTask(id) {
    setTasks(prev => prev.filter(t => t.id !== id));
  }

  function clearCompleted() {
    setTasks(prev => prev.filter(t => !t.completed));
  }

  return (
    <div className="aurora-bg">
      {/* Aurora mid blob */}
      <div className="aurora-mid" aria-hidden="true" />

      <div className="app-container">

        {/* ===== Header Card ===== */}
        <header className="header-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '2px' }}>
            <Sparkles size={22} color="rgba(255,255,255,0.85)" />
            <h1 className="header-title">My Tasks</h1>
          </div>
          <p className="header-subtitle">Stay organized, stay productive.</p>

          <form className="add-task-area" onSubmit={addTask} noValidate>
            <div className="input-row">
              <input
                id="task-title-input"
                className="task-input"
                type="text"
                placeholder="Add a new task…"
                value={title}
                onChange={e => setTitle(e.target.value)}
                autoComplete="off"
                aria-label="Task title"
              />
              <select
                id="task-priority-select"
                className="priority-select"
                value={priority}
                onChange={e => setPriority(e.target.value)}
                aria-label="Task priority"
              >
                <option value="urgent">🔴 Urgent</option>
                <option value="high">🟠 High</option>
                <option value="medium">🔵 Medium</option>
                <option value="low">🟢 Low</option>
              </select>
            </div>
            <textarea
              id="task-desc-input"
              className="desc-input"
              placeholder="Optional description…"
              value={desc}
              onChange={e => setDesc(e.target.value)}
              rows={2}
              aria-label="Task description"
            />
            <button
              id="add-task-btn"
              type="submit"
              className="btn-primary"
              disabled={!title.trim()}
            >
              <Plus size={16} strokeWidth={2.5} />
              Add Task
            </button>
          </form>
        </header>

        {/* ===== Stats Bar ===== */}
        <div className="stats-bar" aria-label="Task statistics">
          {[
            { label: 'Total', value: counts.all },
            { label: 'Active', value: counts.active },
            { label: 'Done', value: counts.completed },
            { label: '% Done', value: counts.all ? Math.round((counts.completed / counts.all) * 100) + '%' : '0%' },
          ].map(s => (
            <div className="stat-chip" key={s.label}>
              <span className="stat-number">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        {/* ===== Filter Bar ===== */}
        <FilterBar filter={filter} setFilter={setFilter} counts={counts} />

        {/* ===== Task List ===== */}
        <div className="list-header">
          <span className="list-title">
            {filter === 'all' ? 'All Tasks' : filter === 'active' ? 'Active' : 'Completed'} ({filteredTasks.length})
          </span>
          {counts.completed > 0 && filter !== 'active' && (
            <button id="clear-completed-btn" className="clear-btn" onClick={clearCompleted}>
              <Trash size={12} /> Clear completed
            </button>
          )}
        </div>

        <div className="task-list" role="list" aria-label="Task list">
          {filteredTasks.length === 0 ? (
            <div className="glass-panel empty-state">
              <div className="empty-state-icon">
                {filter === 'completed' ? '✅' : filter === 'active' ? '⚡' : '📋'}
              </div>
              <div className="empty-state-text">
                {filter === 'completed' ? 'No completed tasks yet' : filter === 'active' ? 'Nothing active!' : 'No tasks yet'}
              </div>
              <div className="empty-state-sub">
                {filter === 'all' ? 'Add your first task above to get started.' : 'Switch filters to see more tasks.'}
              </div>
            </div>
          ) : (
            filteredTasks.map((task, index) => (
              <TodoItem
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onDelete={deleteTask}
                style={{ animationDelay: `${index * 40}ms` }}
              />
            ))
          )}
        </div>

        {/* ===== Footer ===== */}
        <footer className="app-footer">
          24071A05F9 • TODO LIST • © 2026
        </footer>

      </div>
    </div>
  );
}
