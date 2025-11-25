import React from 'react';
import TaskItem from './TaskItem';

export default function TaskList({ tasks, onToggle, onDelete, onUpdate }) {
  if (!tasks.length) return <div className="text-center p-6">No tasks found.</div>;
  return (
    <div className="space-y-3 mt-4">
      {tasks.map(t => (
        <TaskItem key={t.id} task={t} onToggle={onToggle} onDelete={onDelete} onUpdate={onUpdate}/>
      ))}
    </div>
  );
}
