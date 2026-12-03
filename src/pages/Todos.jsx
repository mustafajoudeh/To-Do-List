import { useState } from "react";
import TodoList from "../Components/TodoList";

function Todos({ todos, addTodo, deleteTodo, toggleTodo }) {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (inputValue.trim() === "") return;

    addTodo(inputValue);

    setInputValue("");
  };

  return (
    <section className="todos-page">
      <h1>My Tasks</h1>

      <form onSubmit={handleSubmit} className="todo-form">
        <input
          type="text"
          placeholder="Enter a new task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />

        <button type="submit">Add Task</button>
      </form>

      <p className="task-count">
        Total Tasks: {todos.length} | Completed:{" "}
        {todos.filter((todo) => todo.completed).length}
      </p>

      <TodoList todos={todos} deleteTodo={deleteTodo} toggleTodo={toggleTodo} />
    </section>
  );
}

export default Todos;
