import React, { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const handleAddTodo = () => {
    if (task.trim() === "") {
      window.alert("Please enter a todo before adding!");
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: task.trim(),
      completed: false,
    };

    setTodos([newTodo, ...todos]);
    setTask("");
    window.alert("Todo added successfully ✅");
  };

  const handleToggleComplete = (id) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updatedTodos);
  };

  return (
    <div className="app">
      <div className="todo-card">
        <h1 className="title">My To-Do List</h1>
        <p className="subtitle">Add your tasks and mark them as complete ✅</p>

        <div className="input-row">
          <input
            type="text"
            placeholder="e.g. Finish React assignment"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAddTodo()}
          />
          <button onClick={handleAddTodo}>Add Todo</button>
        </div>

        <div className="todo-list-container">
          {todos.length === 0 ? (
            <p className="empty-text">No tasks yet. Start by adding one above ✨</p>
          ) : (
            <ul className="todo-list">
              {todos.map((todo) => (
                <li key={todo.id} className="todo-item">
                  <label className={todo.completed ? "completed" : ""}>
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => handleToggleComplete(todo.id)}
                    />
                    <span>{todo.text}</span>
                  </label>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
