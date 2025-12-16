import React, { useState, useEffect } from "react";
import TodoCard from "./TodoCard";

function TodosList({ onUnmount }) {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((response) => response.json())
      .then((data) => setTodos(data.slice(0, 15)))
      .catch((error) => console.error("Error fetching todos:", error));

    // Cleanup function
    return () => {
      alert("cleanup worked");
    };
  }, []);

  return (
    <div style={{ fontFamily: "Arial", padding: "20px" }}>
      <h2>Todo List</h2>
      {todos.map((todo) => (
        <TodoCard
          key={todo.id}
          userId={todo.userId}
          title={todo.title}
          completed={todo.completed}
        />
      ))}
      <button onClick={onUnmount}>Unmount Todos</button>
    </div>
  );
}

export default TodosList;