export default function TodoItem({ todo, onToggle }) {
  return (
    <li
      style={{
        textDecoration: todo.done ? "line-through" : "none",
        cursor: "pointer"
      }}
      onClick={() => onToggle(todo.id)}
    >
      {todo.text}
    </li>
  );
}
