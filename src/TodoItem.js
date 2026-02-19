import React from 'react';
import './TodoItem.css';

function TodoItem({ task, onDelete }) {
  return (
    <li className="todo-item">
      {task.text}
      <button onClick={() => onDelete(task.id)}>🗑️</button>
    </li>
  );
}

export default TodoItem;
