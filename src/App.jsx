import { useState } from "react";
import "./App.css";
import TodoInput from "./components/TodoInput"; // Composant input + bouton
import TodoList from "./components/TodoList";   // Composant liste des tâches

function App() {
  // 📌 États
  const [task, setTask] = useState("");        // texte saisi dans l'input
  const [tasks, setTasks] = useState([]);      // liste de toutes les tâches

  // ➕ Ajouter une tâche
  const addTask = () => {
    if (task.trim() === "") return; // ignore si input vide
    setTasks([...tasks, { text: task, completed: false }]); // nouvelle tâche comme objet
    setTask(""); // vide l'input après ajout
  };

  // ❌ Supprimer une tâche
  const deleteTask = (indexToDelete) => {
    setTasks(tasks.filter((_, index) => index !== indexToDelete));
  };

  // ✅ Marquer une tâche comme terminée ou en cours
  const toggleTask = (indexToToggle) => {
    setTasks(
      tasks.map((t, index) =>
        index === indexToToggle ? { ...t, completed: !t.completed } : t
      )
    );
  };

  // ✏️ Modifier le texte d’une tâche
  const editTask = (indexToEdit, newText) => {
    setTasks(
      tasks.map((t, i) => (i === indexToEdit ? { ...t, text: newText } : t))
    );
  };

  return (
    <div className="app-container">
      <div className="app-content">
        <h1>Todo App 🚀</h1>

        {/* Input et bouton */}
        <TodoInput task={task} setTask={setTask} addTask={addTask} />

        {/* Liste des tâches */}
        <TodoList
          tasks={tasks}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
          editTask={editTask}
        />
      </div>
    </div>
  );
}

export default App;

