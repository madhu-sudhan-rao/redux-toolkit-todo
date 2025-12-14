import { useState } from "react";
import { Plus } from "lucide-react";
import "./AddTodo.css";

export default function AddTodo({ onAdd }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    onAdd?.(text.trim());
    setText("");
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="todo-input"
        placeholder="Add a new todo..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button type="submit" className="todo-btn">
        <Plus size={18} />
      </button>
    </form>
  );
}
