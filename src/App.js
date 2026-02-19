import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './Header';
import Footer from './Footer';
import AddTodo from './AddTodo';
import TodoList from './TodoListt'

function App() {
  const [tasks, setTasks] = useState([]);
  const [isDark, setIsDark] = useState(false);

  const [searchTerm, setSearchTerm] = useState('');

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('tasks'));
    if (saved) setTasks(saved);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    setTasks([...tasks, { id: Date.now(), text }]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const filteredTasks = tasks.filter(t =>
    t.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={`app-container ${isDark ? 'dark' : ''}`}>
      <Header />
      <button onClick={() => setIsDark(!isDark)} className="toggle-btn">
      {isDark ? 'Light Mode' : 'Dark Mode'}
      </button>

      <AddTodo onAdd={addTask} />
      <TodoList tasks={filteredTasks} onDelete={deleteTask} />
      <Footer
        taskCount={filteredTasks.length}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />
    </div>
  );
}

export default App;

