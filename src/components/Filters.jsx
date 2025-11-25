import React from 'react';

const statusOptions = [
  { label: 'All', value: 'all' },
  { label: 'Completed', value: 'completed' },
  { label: 'Pending', value: 'pending' }
];

const priorityOptions = [
  { label: 'All', value: 'all' },
  { label: 'High', value: 'high' },
  { label: 'Medium', value: 'medium' },
  { label: 'Low', value: 'low' }
];

export default function Filters({ activeFilter, activePriority, setFilter, setPriority }) {
  return (
    <div className="flex flex-col gap-4 w-full">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500 mb-2">Status</p>
        <div className="flex flex-wrap gap-2">
          {statusOptions.map(option => (
            <button
              type="button"
              key={option.value}
              onClick={() => setFilter(option.value)}
              className={`filter-pill ${activeFilter === option.value ? 'filter-pill--active' : ''}`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500 mb-2">Priority</p>
        <div className="flex flex-wrap gap-2">
          {priorityOptions.map(option => (
            <button
              type="button"
              key={option.value}
              onClick={() => setPriority(option.value)}
              className={`filter-pill ${activePriority === option.value ? 'filter-pill--active' : ''}`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
