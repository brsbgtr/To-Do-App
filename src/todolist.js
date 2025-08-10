import React, { useState, useEffect } from 'react';
import './App.css';

function TodoList() {
  const [inputValue, setInputValue] = useState('');
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = () => {
    if (inputValue.trim() === '') return;
    const newTask = {
      id: Date.now(),
      text: inputValue,
      isDone: false,
    };
    setTasks([...tasks, newTask]);
    setInputValue('');
  };

  const handleDone = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, isDone: !task.isDone } : task
    ));
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const completedTasks = tasks.filter(task => task.isDone);
  const incompleteTasks = tasks.filter(task => !task.isDone);

  return (
    <div style={{ padding: '30px' }}>
      <h2>To-Do App</h2>
      <input
        type="text"
        value={inputValue}
        placeholder="Yeni görev ekle"
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={() => {
        console.log("Input verisi:", inputValue);
        handleAddTask();
      }}>
        Ekle
      
      </button>

      <h3>Görevler</h3>
      <ul>
        {incompleteTasks.map(task => (
          <li key={task.id}>
            {task.text}
            <button onClick={() => handleDone(task.id)}>Bitti</button>
            <button onClick={() => handleDelete(task.id)}>X</button>
          </li>
        ))}
      </ul>

      <h3>Tamamlanan Görevler</h3>
      <ul>
        {completedTasks.map(task => (
          <li key={task.id} style={{ textDecoration: 'line-through' }}>
            {task.text}
            <button onClick={() => handleDone(task.id)}>Geri Al</button>
            <button onClick={() => handleDelete(task.id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
