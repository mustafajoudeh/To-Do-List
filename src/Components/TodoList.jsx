
import TodoItem from "./TodoItem";

function TodoList({ todos, deleteTodo, toggleTodo }) {
  return (
    <div className="todo-list">
      {todos.length === 0 ? (
        <p>No tasks available. Add a new task!</p>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            deleteTodo={deleteTodo}
            toggleTodo={toggleTodo}
          />
        ))
      )}
    </div>
  );
}

export default TodoList;
