import { useState } from "react"
import './App.css'

function App() {
  // État pour le texte saisi dans l'input
  const [task, setTask] = useState("")

  // État pour la liste des tâches (maintenant objets avec text + completed)
  const [tasks, setTasks] = useState([])

  // Ajoute une nouvelle tâche
  const addTask = () => {
    if (task.trim() === "") return // Ignore les tâches vides

    // Chaque tâche est maintenant un objet avec text et completed
    const newTask = { text: task, completed: false }

    setTasks([...tasks, newTask]) // Ajoute la nouvelle tâche
    setTask("")                   // Vide l'input
  }

  // Supprime une tâche par son index
  const deleteTask = (indexToDelete) => {
    setTasks(tasks.filter((_, index) => index !== indexToDelete))
  }

  // Permet de cocher/décocher une tâche
  const toggleTask = (indexToToggle) => {
    setTasks(
      tasks.map((t, index) =>
        index === indexToToggle ? { ...t, completed: !t.completed } : t
      )
    )
  }

  return (
    <div style={{ maxWidth: "400px", margin: "auto", textAlign: "center" }}>
      <h1>Todo App</h1>

      {/* Input contrôlé */}
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && addTask()} // Ajout avec Enter
        style={{ padding: "8px", width: "70%", marginRight: "5px" }}
      />

      <button onClick={addTask} style={{ padding: "5px 10px", cursor: "pointer" }}>
        Ajouter
      </button>

      {/* Liste des tâches */}
      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {tasks.map((t, index) => (
          <li key={index} style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
            {/* Checkbox pour marquer la tâche terminée */}
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => toggleTask(index)}
            />

            {/* Texte de la tâche avec style conditionnel si completed */}
            <span style={{ textDecoration: t.completed ? "line-through" : "none" }}>
              {t.text}
            </span>

            {/* Bouton pour supprimer */}
            <button onClick={() => deleteTask(index)} style={{ cursor: "pointer" }}>
              Supprimer
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
