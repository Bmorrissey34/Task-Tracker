import React from 'react';
import TaskList from './components/TaskList';

export default function App() {
  return (
    <div className="container">
      <h1>Task Tracker</h1>
      <TaskList />
    </div>
  );
}
