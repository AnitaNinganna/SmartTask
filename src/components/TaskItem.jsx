const TaskItem = ({ task, onEdit, onDelete, onStatusChange }) => {
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'Completed';

  return (
    <div className={`task-item ${task.status.toLowerCase().replace(' ', '-')}${isOverdue ? ' overdue' : ''}`}>
      <div className="task-header">
        <h3>{task.title}</h3>
        <span className={`priority-badge ${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>
      </div>
      <p className="task-description">{task.description}</p>
      <div className="task-meta">
        <p>Category: <span className="category">{task.category}</span></p>
        <p>Due: <span className={`due-date ${isOverdue ? 'overdue-text' : ''}`}>{task.dueDate || 'No due date'}</span></p>
      </div>
      <div className="task-actions">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
          className="status-select"
        >
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
        <button onClick={() => onEdit(task)} className="edit-btn">Edit</button>
        <button onClick={() => {
          if (window.confirm('Are you sure you want to delete this task?')) {
            onDelete(task.id);
          }
        }} className="delete-btn">Delete</button>
      </div>
    </div>
  );
};

export default TaskItem;