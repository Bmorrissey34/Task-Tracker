import React from 'react';

export default function TaskItem({ task, onEdit, onDelete, onStatusChange }) {
  const statusLabels = {
    'todo': 'To Do',
    'in-progress': 'In Progress',
    'done': 'Done'
  };

  return (
    <div className="task-item">
      <div className="task-content">
        <strong>{task.title}</strong>
        <div className="meta">{new Date(task.createdAt).toLocaleString()}</div>
        {task.description && <p className="description">{task.description}</p>}
      </div>
      <div className="actions">
        <select 
          value={task.status} 
          onChange={(e) => onStatusChange(e.target.value)}
          className="status-select"
        >
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <button onClick={onEdit}>Edit</button>
        <button onClick={onDelete} className="delete-btn">Delete</button>
      </div>
    </div>
  );
}
