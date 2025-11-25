import React, { useState } from 'react';

export default function TaskForm({ onAdd, initial, onClose }) {
  const [title, setTitle] = useState(initial?.title || '');
  const [description, setDescription] = useState(initial?.description || '');
  const [priority, setPriority] = useState(initial?.priority || 'low');
  const [dueDate, setDueDate] = useState(initial?.dueDate || '');
  const isEditing = Boolean(initial);

  const submit = (e) => {
    e.preventDefault();
    if (!title || !dueDate) return alert('Title and Due Date required');
    const payload = { title, description, priority, dueDate };
    if (isEditing) {
      onAdd({ ...initial, ...payload });
      onClose && onClose();
    } else {
      onAdd(payload);
      setTitle('');
      setDescription('');
      setPriority('low');
      setDueDate('');
    }
  };

  return (
    <form onSubmit={submit} className="card space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
            {isEditing ? 'Edit task' : 'New task'}
          </p>
          <h3 className="text-2xl font-poppins font-semibold text-slate-900">
            {isEditing ? 'Polish the details' : 'Capture an action'}
          </h3>
        </div>
        <span className="pill-badge">Due date required</span>
      </div>

      <div className="space-y-4">
        <div>
          <label className="form-label" htmlFor="task-title">Title</label>
          <input
            id="task-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Present roadmap to leadership"
            className="input-field"
          />
        </div>

        <div>
          <label className="form-label" htmlFor="task-desc">Description</label>
          <textarea
            id="task-desc"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Outline the talking points, blockers, and next steps."
            className="textarea-field"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="form-label" htmlFor="task-priority">Priority</label>
            <select
              id="task-priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="input-field"
            >
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
          <div>
            <label className="form-label" htmlFor="task-date">Due date</label>
            <input
              id="task-date"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="input-field"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button className="btn-primary" type="submit">
          {isEditing ? 'Save changes' : 'Save task'}
        </button>
        {onClose && (
          <button type="button" onClick={onClose} className="btn-ghost">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
