import React, { useEffect, useState } from 'react';
import TaskForm from './TaskForm';
import TaskItem from './TaskItem';

// Use Vite env vars (must start with VITE_). `process` is not available in the browser.
const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/tasks';

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingTask, setEditingTask] = useState(null);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await fetch(API);
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      setError('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleCreate = async (task) => {
    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(task)
      });
      const data = await res.json();
      setTasks((t) => [data, ...t]);
    } catch (err) {
      setError('Failed to create task');
    }
  };

  const handleUpdate = async (id, updates) => {
    try {
      const res = await fetch(`${API}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      const data = await res.json();
      setTasks((t) => t.map((x) => (x._id === id ? data : x)));
      setEditingTask(null);
    } catch (err) {
      setError('Failed to update task');
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`${API}/${id}`, { method: 'DELETE' });
      setTasks((t) => t.filter((x) => x._id !== id));
    } catch (err) {
      setError('Failed to delete task');
    }
  };

  return (
    <div>
      <TaskForm onCreate={handleCreate} editingTask={editingTask} onUpdate={handleUpdate} onCancel={() => setEditingTask(null)} />

      {loading && <p>Loading tasks...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div>
        {tasks.map((task) => (
          <TaskItem 
            key={task._id} 
            task={task} 
            onEdit={() => setEditingTask(task)} 
            onDelete={() => handleDelete(task._id)} 
            onStatusChange={(newStatus) => handleUpdate(task._id, { status: newStatus })}
          />
        ))}
      </div>
    </div>
  );
}
