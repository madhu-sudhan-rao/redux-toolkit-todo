import { Check, Trash2 } from "lucide-react";
import "./Todos.css";

export default function Todos({ todos = [], onToggle, onDelete }) {
  if (!todos.length) {
    return <p className="todo-empty">No todos yet ✨</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className={`todo-item ${todo.completed ? "completed" : ""}`}
        >
          <button
            className="todo-check"
            onClick={() => onToggle(todo.id)}
            aria-label="Toggle todo"
          >
            <Check size={16} />
          </button>

          <span className="todo-text">{todo.text}</span>

          <button
            className="todo-delete"
            onClick={() => onDelete(todo.id)}
            aria-label="Delete todo"
          >
            <Trash2 size={16} />
          </button>
        </li>
      ))}
    </ul>
  );
}
