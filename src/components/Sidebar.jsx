import React from 'react';

const statusFilters = [
  { label: 'All tasks', value: 'all' },
  { label: 'Completed', value: 'completed' },
  { label: 'Pending', value: 'pending' }
];

const priorityFilters = [
  { label: 'All priorities', value: 'all' },
  { label: 'High', value: 'high' },
  { label: 'Medium', value: 'medium' },
  { label: 'Low', value: 'low' }
];

export default function Sidebar({ setFilter, setPriority }) {
  return (
    <aside className="w-64 hidden lg:block">
      <div className="sticky top-6 space-y-4">
        <div className="card space-y-3">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Status</p>
          <div className="flex flex-col gap-2">
            {statusFilters.map(option => (
              <button
                key={option.value}
                type="button"
                onClick={() => setFilter(option.value)}
                className="sidebar-link"
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="card space-y-3">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Priority</p>
          <div className="flex flex-col gap-2">
            {priorityFilters.map(option => (
              <button
                key={option.value}
                type="button"
                onClick={() => setPriority(option.value)}
                className="sidebar-link"
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
