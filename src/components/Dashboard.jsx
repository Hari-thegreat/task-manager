import React, { useEffect, useState } from 'react';
import { format, differenceInCalendarDays, addDays } from 'date-fns';
import TaskForm from './TaskForm';
import TaskList from './TaskList';
import Filters from './Filters';
import Header from './header';
import Sidebar from './Sidebar';
import useDebounce from '../hooks/useDebounce';
import { saveTasks, loadTasks } from '../utils/storage';

const seedTasks = () => {
  const stored = loadTasks();
  if (stored?.length) return stored;
  const today = new Date();
  return [
    {
      id: Date.now(),
      title: 'Finalize quarterly roadmap',
      description: 'Consolidate feedback from design + engineering and lock the Q2 roadmap.',
      priority: 'high',
      dueDate: format(addDays(today, 2), 'yyyy-MM-dd'),
      completed: false,
    },
    {
      id: Date.now() - 1,
      title: 'Prepare stakeholder update',
      description: 'Slide deck covering KPIs, wins, and upcoming risks.',
      priority: 'medium',
      dueDate: format(addDays(today, 5), 'yyyy-MM-dd'),
      completed: false,
    },
    {
      id: Date.now() - 2,
      title: 'Inbox zero ritual',
      description: 'Clear backlog of support tickets and tag follow-ups.',
      priority: 'low',
      dueDate: format(addDays(today, -1), 'yyyy-MM-dd'),
      completed: true,
    },
  ];
};

export default function Dashboard() {
  const [tasks, setTasks] = useState(seedTasks);
  const [filter, setFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);
  const user = JSON.parse(sessionStorage.getItem('user') || '{}');

  useEffect(() => saveTasks(tasks), [tasks]);

  useEffect(() => {
    const checkPending = () => {
      const pending = tasks.filter(t => !t.completed);
      if (pending.length) {
        console.log('Mock email: you have', pending.length, 'pending tasks');
      }
    };
    const id = setInterval(checkPending, 1200000);
    return () => clearInterval(id);
  }, [tasks]);

  const addTask = (task) => setTasks(prev => [{ id: Date.now(), ...task, completed: false }, ...prev]);
  const updateTask = (id, patch) => setTasks(prev => prev.map(t => t.id === id ? { ...t, ...patch } : t));
  const deleteTask = (id) => setTasks(prev => prev.filter(t => t.id !== id));
  const toggleTask = (id) => setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));

  const results = tasks.filter(t => {
    if (filter === 'completed' && !t.completed) return false;
    if (filter === 'pending' && t.completed) return false;
    if (priorityFilter !== 'all' && t.priority !== priorityFilter) return false;
    const q = debouncedQuery.trim().toLowerCase();
    if (!q) return true;
    return (t.title + ' ' + t.description).toLowerCase().includes(q);
  });

  const total = tasks.length;
  const pending = tasks.filter(t => !t.completed).length;
  const completed = tasks.filter(t => t.completed).length;
  const completionRate = total ? Math.round((completed / total) * 100) : 0;
  const priorityStats = ['high', 'medium', 'low'].map(level => {
    const count = tasks.filter(t => t.priority === level).length;
    const percent = total ? Math.round((count / total) * 100) : 0;
    return { level, count, percent };
  });

  const describeDueDate = (dateStr) => {
    if (!dateStr) return { label: 'No due date', tone: 'muted', dateLabel: '—' };
    const date = new Date(`${dateStr}T00:00:00`);
    if (Number.isNaN(date.getTime())) return { label: 'No due date', tone: 'muted', dateLabel: '—' };
    const days = differenceInCalendarDays(date, new Date());
    if (days < 0) return { label: `${Math.abs(days)}d overdue`, tone: 'danger', dateLabel: format(date, 'MMM d') };
    if (days === 0) return { label: 'Due today', tone: 'warning', dateLabel: format(date, 'MMM d') };
    if (days === 1) return { label: 'Due tomorrow', tone: 'warning', dateLabel: format(date, 'MMM d') };
    return { label: `Due in ${days}d`, tone: 'muted', dateLabel: format(date, 'MMM d') };
  };

  const upcomingFocus = [...tasks]
    .filter(t => !t.completed && t.dueDate)
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

  const highlightTask = upcomingFocus[0];
  const focusDueMeta = highlightTask ? describeDueDate(highlightTask.dueDate) : null;
  const timelineTasks = upcomingFocus.slice(0, 4);

  return (
    <div className="min-h-screen dashboard-bg">
      <div className="relative max-w-6xl mx-auto px-4 py-10">
        <div className="bg-blob bg-blob--one" aria-hidden="true" />
        <div className="bg-blob bg-blob--two" aria-hidden="true" />

        <div className="relative z-10 space-y-8">
          <Header userEmail={user.email || 'you@example.com'} />

          <div className="grid gap-8 lg:grid-cols-[260px,1fr]">
            <Sidebar setFilter={setFilter} setPriority={setPriorityFilter} />

            <main className="space-y-10">
              <section className="dashboard-hero">
                <div className="hero-content">
                  <div>
                    <p className="hero-eyebrow">Command Center</p>
                    <h2 className="hero-title">Stay ahead of every task</h2>
                    <p className="hero-subtitle">
                      Track priorities, due dates, and progress within a layered, immersive workspace.
                    </p>
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      <div className="search-field">
                        <span className="search-icon" aria-hidden="true">🔍</span>
                        <input
                          className="search-input"
                          placeholder="Search tasks or descriptions"
                          value={query}
                          onChange={(e) => setQuery(e.target.value)}
                        />
                      </div>
                      <button
                        className="btn-primary"
                        onClick={() => {
                          const el = document.getElementById('task-form');
                          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }}
                      >
                        Add Task
                      </button>
                    </div>
                  </div>

                  <div className="hero-stats">
                    <div className="stat-card">
                    <p>Total tasks</p>
                    <div className="stat-value">{total}</div>
                    <span className="stat-trend">All projects</span>
                    </div>
                    <div className="stat-card">
                    <p>Pending</p>
                    <div className="stat-value">{pending}</div>
                    <span className="stat-trend text-warning">Needs attention</span>
                    </div>
                    <div className="stat-card">
                    <p>Completed</p>
                    <div className="stat-value">{completed}</div>
                    <span className="stat-trend text-success">{completionRate}% success</span>
                    </div>
                  </div>
                </div>
              </section>

              <section className="complex-grid">
                <div className="focus-panel gradient-panel">
                  <div className="panel-overlay" aria-hidden="true" />
                  {highlightTask ? (
                    <>
                      <p className="panel-eyebrow">Focus task</p>
                      <h3 className="panel-title">{highlightTask.title}</h3>
                      <p className="panel-copy">
                        {highlightTask.description || 'Break this task into actionable subtasks and align stakeholders.'}
                      </p>
                      <div className="panel-meta">
                        <span className={`pill-badge pill-${focusDueMeta.tone}`}>
                          {focusDueMeta.label}
                        </span>
                        <span className="pill-ghost">
                          Due {focusDueMeta.dateLabel}
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="space-y-4">
                      <p className="panel-eyebrow">Focus task</p>
                      <h3 className="panel-title">All clear for now</h3>
                      <p className="panel-copy">Add a due date to a task and it will surface here as soon as it needs you.</p>
                      <button className="btn-primary" onClick={() => document.getElementById('task-form')?.scrollIntoView({ behavior: 'smooth' })}>
                        Create task
                      </button>
                    </div>
                  )}
                </div>

                <div className="glass-stack space-y-4">
                  <div className="card timeline-card">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Timeline</p>
                        <h3 className="text-xl font-poppins font-semibold text-slate-900">Upcoming commitments</h3>
                      </div>
                    </div>
                    <ul className="timeline">
                      {timelineTasks.length ? timelineTasks.map((task, idx) => {
                        const dueMeta = describeDueDate(task.dueDate);
                        return (
                          <li key={task.id} className="timeline-item">
                            <div className="timeline-marker">
                              <span className={`timeline-dot priority-${task.priority}`} />
                              {idx !== timelineTasks.length - 1 && <span className="timeline-line" />}
                            </div>
                            <div className="timeline-content">
                              <p className="timeline-title">{task.title}</p>
                              <p className="timeline-meta">
                                {dueMeta.dateLabel} • <span className={`tone-${dueMeta.tone}`}>{dueMeta.label}</span>
                              </p>
                            </div>
                            <span className={`timeline-chip priority-${task.priority}`}>{task.priority}</span>
                          </li>
                        );
                      }) : (
                        <li className="timeline-empty">No upcoming deadlines. Great job staying ahead.</li>
                      )}
                    </ul>
                  </div>

                  <div className="card priority-card">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Priority mix</p>
                        <h3 className="text-xl font-poppins font-semibold text-slate-900">Load distribution</h3>
                      </div>
                      <span className="pill-outline">{total} total</span>
                    </div>
                    <div className="space-y-4 mt-4">
                      {priorityStats.map(stat => (
                        <div key={stat.level}>
                          <div className="flex items-center justify-between text-sm text-slate-500 mb-1">
                            <span className="font-semibold text-slate-700 capitalize">{stat.level}</span>
                            <span>{stat.count} tasks</span>
                          </div>
                          <div className="priority-bar">
                            <div
                              className={`priority-bar__fill priority-${stat.level}`}
                              style={{ width: `${stat.percent}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              <section className="card layered-panel">
                <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Filters</p>
                    <h3 className="text-2xl font-poppins font-semibold text-slate-800">Tune your view</h3>
                  </div>
                  <Filters
                    activeFilter={filter}
                    activePriority={priorityFilter}
                    setFilter={setFilter}
                    setPriority={setPriorityFilter}
                  />
                </div>
              </section>

              <section id="task-form" className="surface-layer">
                <TaskForm onAdd={addTask} />
              </section>

              <section className="surface-layer">
                <TaskList tasks={results} onToggle={toggleTask} onDelete={deleteTask} onUpdate={updateTask} />
              </section>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}
