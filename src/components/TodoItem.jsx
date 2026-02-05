import { useState } from "react";
import "./TodoItem.css";

function TodoItem({ task, index, toggleTask, deleteTask, editTask }) {
  // 📌 États pour le mode édition
  const [isEditing, setIsEditing] = useState(false); // mode édition activé ou non
  const [editText, setEditText] = useState(task.text); // texte en cours d'édition

  // 💡 Actions édition
  const handleEdit = () => setIsEditing(true);
  const handleSave = () => {
    if (editText.trim() !== "") editTask(index, editText); // sauvegarde texte
    setIsEditing(false); // quitte le mode édition
  };
  const handleCancel = () => {
    setEditText(task.text); // reset texte si annulation
    setIsEditing(false);
  };

  return (
    <li className="todo-item">
      <div className="left">
        {/* Checkbox pour cocher/décocher */}
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(index)}
        />

        {/* Affichage ou édition du texte */}
        {isEditing ? (
          <input
            className="edit-input"
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSave();
              if (e.key === "Escape") handleCancel();
            }}
          />
        ) : (
          <span
            className={task.completed ? "completed" : ""}
            onClick={handleEdit}
          >
            {task.text}
          </span>
        )}

        {/* Badge état */}
        <span className={`task-status ${task.completed ? "done" : "pending"}`}>
          {task.completed ? "Terminée ✅" : "En cours ⏳"}
        </span>
      </div>

      {/* Boutons édition / suppression */}
      {isEditing ? (
        <div className="edit-buttons">
          <button onClick={handleSave}>💾</button>
          <button onClick={handleCancel}>❌</button>
        </div>
      ) : (
        <button className="delete-btn" onClick={() => deleteTask(index)}>
          Supprimer
        </button>
      )}
    </li>
  );
}

export default TodoItem;


