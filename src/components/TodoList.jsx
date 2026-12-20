import ToDoItem from "./ToDoItem";

function TodoList({ tasks, toggleTask, deleteTask }) {
  return (
    <ul className="todo-list">
      {tasks.length === 0 ? (
        <li className="empty-message">No tasks found.</li>
      ) : (
        tasks.map((task) => (
          <ToDoItem
            key={task.id}
            task={task}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
          />
        ))
      )}
    </ul>
  );
}

export default TodoList;