import React, { useState } from 'react';
import TaskForm from './TaskForm';

const priorityCopy = {
  high: 'High priority',
  medium: 'Medium priority',
  low: 'Low priority'
};

export default function TaskItem({ task, onToggle, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const isCompleted = task.completed;

  return (
    <>
      <article className={`task-card ${isCompleted ? 'task-card--done' : ''}`}>
        <button
          type="button"
          className={`check-toggle ${isCompleted ? 'check-toggle--done' : ''}`}
          onClick={() => onToggle(task.id)}
        >
          <span className="sr-only">Toggle completion</span>
          {isCompleted && '✓'}
        </button>

        <div className="flex-1 space-y-3">
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div>
              <h3 className="task-title">{task.title}</h3>
              <p className="task-desc">
                {task.description || 'No description added yet.'}
              </p>
            </div>
            <span className={`priority-chip priority-chip--${task.priority}`}>
              {priorityCopy[task.priority] || 'Priority'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
            <span className="due-chip">
              Due <strong className="text-slate-800">{task.dueDate || '—'}</strong>
            </span>
            <span className="status-chip">
              {isCompleted ? 'Completed' : 'Pending'}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <button onClick={() => setEditing(true)} className="btn-soft" type="button">
            Edit
          </button>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Delete this task?')) onDelete(task.id);
            }}
            className="btn-ghost text-danger hover:text-danger focus-visible:ring-danger/60"
          >
            Delete
          </button>
        </div>
      </article>

      {editing && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-panel">
            <h4 className="text-xl font-poppins font-semibold mb-4">Edit task</h4>
            <TaskForm
              initial={task}
              onAdd={(updated) => {
                onUpdate(task.id, updated);
                setEditing(false);
              }}
              onClose={() => setEditing(false)}
            />
          </div>
        </div>
      )}
    </>
  );
}
