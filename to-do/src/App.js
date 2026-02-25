import React, { useState, useEffect } from "react";
import {
  getAllTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} from "./TodoService";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  // Fetch all todos when component loads
  useEffect(() => {
    refreshTodos();
  }, []);

  const refreshTodos = () => {
    getAllTodos()
      .then((response) => {
        setTodos(response.data);
      })
      .catch((error) => console.error(error));
  };

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;

    const newTodo = { title: input, completed: false };
    createTodo(newTodo)
      .then(() => {
        setInput("");
        refreshTodos();
      })
      .catch((error) => console.error(error));
  };

  const handleDelete = (id) => {
    deleteTodo(id)
      .then(() => refreshTodos())
      .catch((error) => console.error(error));
  };

  const handleToggleComplete = (todo) => {
    updateTodo(todo.id, {
      ...todo,
      completed: !todo.completed,
    })
      .then(() => refreshTodos())
      .catch((error) => console.error(error));
  };

  return (
    <div className="App">
      <h1>React + Spring Boot Todo List</h1>

      <form onSubmit={handleAddTodo}>
        <input
          type="text"
          placeholder="Enter a new todo"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
              cursor: "pointer",
            }}
            onClick={() => handleToggleComplete(todo)}
          >
            {todo.title}
            {"  "}
            <button onClick={() => handleDelete(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;