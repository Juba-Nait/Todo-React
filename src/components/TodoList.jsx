
import "./TodoList.css";
import TodoItem from "./TodoItem";

function TodoList({ tasks, toggleTask, deleteTask, editTask }) {
  return (
    <ul className="todo-list">
      {tasks.map((task, index) => (
        <TodoItem
          key={index}             // clé unique pour React
          task={task}             // objet tâche
          index={index}           // index de la tâche
          toggleTask={toggleTask} // fonction checkbox
          deleteTask={deleteTask} // fonction supprimer
          editTask={editTask}     // fonction éditer
        />
      ))}
    </ul>
  );
}

export default TodoList;


