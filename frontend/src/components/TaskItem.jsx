function TaskItem({ task, onStatusChange, onDelete }) {
  return (
    <div className="task">
      <h3>{task.title}</h3>

      <p>{task.description}</p>

      <p>
        Priority: <strong>{task.priority}</strong>
      </p>

      <select
        value={task.status}
        onChange={(e) =>
          onStatusChange(task._id, e.target.value)
        }
      >
        <option value="todo">Todo</option>
        <option value="in_progress">In Progress</option>
        <option value="done">Done</option>
      </select>

      <button onClick={() => onDelete(task._id)}>
        Delete
      </button>
    </div>
  );
}

export default TaskItem;