"use client";

import { useEffect, useState } from "react";

 function CSR() {
  const [todos, setTodos] = useState([]);

  async function getTodos() {
    const res = await fetch("https://69173d43a7a34288a2800c44.mockapi.io/api/v1/posts");
    const data = await res.json();
    setTodos(data);
  }

  useEffect(() => {
    getTodos();
  }, []);

  return (
    <div className="grid grid-cols-4">
      {todos.map((todo) => (
        <div key={todo.id} className="todo-item">
          <p>{todo.name}</p>
        </div>
      ))}
    </div>
  );
}

export default CSR; 