import "./TodoInput.css";

function TodoInput({ task, setTask, addTask }) {
  return (
    <div className="todo-input">
      {/* Input contrôlé */}
      <input
        type="text"
        value={task}                       // valeur de l'état task
        onChange={(e) => setTask(e.target.value)} // met à jour l'état
        onKeyDown={(e) => e.key === "Enter" && addTask()} // Enter pour ajouter
        placeholder="Ajouter une tâche..."
      />
      {/* Bouton Ajouter */}
      <button onClick={addTask}>Ajouter</button>
    </div>
  );
}

export default TodoInput;

