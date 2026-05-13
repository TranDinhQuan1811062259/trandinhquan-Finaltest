import React, { useState } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [currentTab, setCurrentTab] = useState('All');

  // Thêm Task mới
  const addTodo = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      active: true,
    };
    setTodos([...todos, newTodo]);
    setInputValue('');
  };

  // Đánh dấu hoàn thành/chưa hoàn thành
  const toggleTodo = (id) => {
    const newTodos = todos.map(todo => {
      if (todo.id === id) {
        return { ...todo, active: !todo.active };
      }
      return todo;
    });
    setTodos(newTodos);
  };
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const deleteAllCompleted = () => {
    setTodos(todos.filter(todo => todo.active === true));
  };

  const filteredTodos = todos.filter(todo => {
    if (currentTab === 'Active') return todo.active === true;
    if (currentTab === 'Completed') return todo.active === false;
    return true; // Tab All
  });

  return (
    <div className="container">
      <h1>#todo</h1>
      
      {/* Tab Navigation */}
      <div className="tabs">
        {['All', 'Active', 'Completed'].map(tab => (
          <button 
            key={tab} 
            className={currentTab === tab ? 'active-tab' : ''}
            onClick={() => setCurrentTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {currentTab !== 'Completed' && (
        <form onSubmit={addTodo} className="add-form">
          <input 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="add details" 
          />
          <button type="submit">Add</button>
        </form>
      )}

      <ul className="todo-list">
        {filteredTodos.map(todo => (
          <li key={todo.id} className="todo-item">
            <input 
              type="checkbox" 
              checked={!todo.active} 
              onChange={() => toggleTodo(todo.id)} 
            />
            <span className={!todo.active ? 'completed-text' : ''}>
              {todo.text}
            </span>
            {currentTab === 'Completed' && (
              <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
                🗑️
              </button>
            )}
          </li>
        ))}
      </ul>
      {currentTab === 'Completed' && filteredTodos.length > 0 && (
        <button className="delete-all" onClick={deleteAllCompleted}>
          🗑️ delete all
        </button>
      )}
    </div>
  );
}

export default App;