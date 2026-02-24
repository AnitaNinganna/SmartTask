import TaskItem from './TaskItem';

const TaskList = ({ tasks, onEdit, onDelete, onStatusChange, filterStatus, filterPriority, filterCategory, sortBy, searchTerm }) => {
  let filteredTasks = tasks;

  if (filterStatus !== 'All') {
    filteredTasks = filteredTasks.filter(task => task.status === filterStatus);
  }

  if (filterPriority !== 'All') {
    filteredTasks = filteredTasks.filter(task => task.priority === filterPriority);
  }

  if (filterCategory !== 'All') {
    filteredTasks = filteredTasks.filter(task => task.category === filterCategory);
  }

  if (searchTerm) {
    filteredTasks = filteredTasks.filter(task =>
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  if (sortBy === 'dueDate') {
    filteredTasks = [...filteredTasks].sort((a, b) => new Date(a.dueDate || '9999-12-31') - new Date(b.dueDate || '9999-12-31'));
  } else if (sortBy === 'priority') {
    const priorityOrder = { 'High': 3, 'Medium': 2, 'Low': 1 };
    filteredTasks = [...filteredTasks].sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
  } else if (sortBy === 'createdAt') {
    filteredTasks = [...filteredTasks].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } else if (sortBy === 'title') {
    filteredTasks = [...filteredTasks].sort((a, b) => a.title.localeCompare(b.title));
  }

  return (
    <div className="task-list">
      {filteredTasks.length === 0 ? (
        <div className="no-tasks">
          <div className="empty-icon">📝</div>
          <h3>No tasks found</h3>
          <p>
            {searchTerm || filterStatus !== 'All' || filterPriority !== 'All' || filterCategory !== 'All'
              ? "Try adjusting your filters or search terms."
              : "Get started by adding your first task above!"}
          </p>
          {(searchTerm || filterStatus !== 'All' || filterPriority !== 'All' || filterCategory !== 'All') && (
            <button
              onClick={() => {
                // This would need to be passed down or handled differently
                // For now, just show the message
              }}
              className="clear-filters-btn"
            >
              Clear Filters
            </button>
          )}
        </div>
      ) : (
        filteredTasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
            onStatusChange={onStatusChange}
          />
        ))
      )}
    </div>
  );
};

export default TaskList;