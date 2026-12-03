
import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Home from "./pages/Home";
import Todos from "./pages/Todos";

function App() {
  const [todos, setTodos] = useState([
    { id: 1, title: "Learn React Components", completed: true },
    { id: 2, title: "Practice useState", completed: false },
    { id: 3, title: "Build Todo App", completed: false },
  ]);

  const addTodo = (title) => {
    const newTodo = {
      id: Date.now(),
      title: title,
      completed: false,
    };

    setTodos([...todos, newTodo]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/todos"
          element={
            <Todos
              todos={todos}
              addTodo={addTodo}
              deleteTodo={deleteTodo}
              toggleTodo={toggleTodo}
            />
          }
        />
      </Routes>
    </>
  );
}

export default App;
