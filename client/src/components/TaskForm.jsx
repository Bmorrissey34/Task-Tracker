import React, { useEffect, useState } from 'react';

export default function TaskForm({ onCreate, editingTask, onUpdate, onCancel }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('todo');

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title || '');
      setDescription(editingTask.description || '');
      setStatus(editingTask.status || 'todo');
    } else {
      setTitle('');
      setDescription('');
      setStatus('todo');
    }
  }, [editingTask]);

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    if (editingTask) {
      onUpdate(editingTask._id, { title, description, status });
    } else {
      onCreate({ title, description, status });
      setTitle('');
      setDescription('');
      setStatus('todo');
    }
  };

  return (
    <form onSubmit={submit} className="task-form">
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
      <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" />
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="todo">To Do</option>
        <option value="in-progress">In Progress</option>
        <option value="done">Done</option>
      </select>
      <button type="submit">{editingTask ? 'Update' : 'Add'}</button>
      {editingTask && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}
