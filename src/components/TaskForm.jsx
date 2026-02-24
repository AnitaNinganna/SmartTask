import { useState, useEffect } from 'react';

const TaskForm = ({ onAddTask, onCancel, editingTask }) => {
  const [title, setTitle] = useState(editingTask?.title || '');
  const [description, setDescription] = useState(editingTask?.description || '');
  const [priority, setPriority] = useState(editingTask?.priority || 'Medium');
  const [dueDate, setDueDate] = useState(editingTask?.dueDate || '');
  const [dueTime, setDueTime] = useState(editingTask?.dueTime || '');
  const [status, setStatus] = useState(editingTask?.status || 'To Do');
  const [category, setCategory] = useState(editingTask?.category || 'General');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const maxTitleLength = 100;
  const maxDescriptionLength = 500;

  useEffect(() => {
    // Reset form when editingTask changes
    if (editingTask) {
      setTitle(editingTask.title || '');
      setDescription(editingTask.description || '');
      setPriority(editingTask.priority || 'Medium');
      setDueDate(editingTask.dueDate || '');
      setDueTime(editingTask.dueTime || '');
      setStatus(editingTask.status || 'To Do');
      setCategory(editingTask.category || 'General');
    }
  }, [editingTask]);

  const validateForm = () => {
    const newErrors = {};
    if (!title.trim()) {
      newErrors.title = 'Title is required';
    } else if (title.length > maxTitleLength) {
      newErrors.title = `Title must be ${maxTitleLength} characters or less`;
    }
    if (description.length > maxDescriptionLength) {
      newErrors.description = `Description must be ${maxDescriptionLength} characters or less`;
    }
    if (dueDate) {
      const dueDateTime = dueTime ? new Date(dueDate + 'T' + dueTime) : new Date(dueDate);
      if (dueDateTime < new Date()) {
        newErrors.dueDate = 'Due date and time cannot be in the past';
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    const newTask = {
      id: editingTask ? editingTask.id : Date.now(),
      title: title.trim(),
      description: description.trim(),
      priority,
      dueDate,
      dueTime,
      status,
      category,
      createdAt: editingTask ? editingTask.createdAt : new Date().toISOString(),
    };

    try {
      await onAddTask(newTask);
      if (!editingTask) {
        // Only reset for new tasks
        setTitle('');
        setDescription('');
        setPriority('Medium');
        setDueDate('');
        setDueTime('');
        setStatus('To Do');
        setCategory('General');
      }
      setErrors({});
    } catch {
      setErrors({ submit: 'Failed to save task. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    setTitle('');
    setDescription('');
    setPriority('Medium');
    setDueDate('');
    setDueTime('');
    setStatus('To Do');
    setCategory('General');
    setErrors({});
    onCancel();
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return '#dc3545';
      case 'Medium': return '#ffc107';
      case 'Low': return '#28a745';
      default: return '#6c757d';
    }
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <div className="form-section">
        <div className="form-group">
          <label htmlFor="title" className="form-label">
            📝 Task Title <span className="required">*</span>
          </label>
          <input
            id="title"
            type="text"
            placeholder="Enter task title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={errors.title ? 'error' : ''}
            maxLength={maxTitleLength}
            required
            autoFocus
          />
          <div className="input-footer">
            {errors.title && <span className="error-message">{errors.title}</span>}
            <span className={`char-count ${title.length > maxTitleLength * 0.9 ? 'warning' : ''}`}>
              {title.length}/{maxTitleLength}
            </span>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="description" className="form-label">
            📄 Description
          </label>
          <textarea
            id="description"
            placeholder="Enter task description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="4"
            maxLength={maxDescriptionLength}
            className={errors.description ? 'error' : ''}
          />
          <div className="input-footer">
            {errors.description && <span className="error-message">{errors.description}</span>}
            <span className={`char-count ${description.length > maxDescriptionLength * 0.9 ? 'warning' : ''}`}>
              {description.length}/{maxDescriptionLength}
            </span>
          </div>
        </div>
      </div>

      <div className="form-section">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="priority" className="form-label">
              🚩 Priority
            </label>
            <div className="select-wrapper">
              <select
                id="priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                style={{ borderLeftColor: getPriorityColor(priority) }}
              >
                <option value="Low">🟢 Low Priority</option>
                <option value="Medium">🟡 Medium Priority</option>
                <option value="High">🔴 High Priority</option>
              </select>
              <div
                className="priority-indicator"
                style={{ backgroundColor: getPriorityColor(priority) }}
              ></div>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="category" className="form-label">
              📂 Category
            </label>
            <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="General">📋 General</option>
              <option value="Work">💼 Work</option>
              <option value="Personal">🏠 Personal</option>
              <option value="Urgent">🚨 Urgent</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="dueDate" className="form-label">
              📅 Due Date
            </label>
            <input
              id="dueDate"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className={errors.dueDate ? 'error' : ''}
              min={new Date().toISOString().split('T')[0]}
            />
            {errors.dueDate && <span className="error-message">{errors.dueDate}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="dueTime" className="form-label">
              🕒 Due Time
            </label>
            <input
              id="dueTime"
              type="time"
              value={dueTime}
              onChange={(e) => setDueTime(e.target.value)}
              className={errors.dueTime ? 'error' : ''}
            />
            {errors.dueTime && <span className="error-message">{errors.dueTime}</span>}
          </div>
        </div>
      </div>

      {editingTask && (
        <div className="form-group">
          <label htmlFor="status" className="form-label">
            📊 Status
          </label>
          <select id="status" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="To Do">To Do</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      )}

      {errors.submit && (
        <div className="error-message submit-error">{errors.submit}</div>
      )}

      <div className="form-actions">
        <button
          type="submit"
          className="submit-btn"
          disabled={isSubmitting}
        >
          {isSubmitting ? '⏳ Saving...' : editingTask ? '✏️ Update Task' : '➕ Add Task'}
        </button>
        <button
          type="button"
          onClick={handleCancel}
          className="cancel-btn"
          disabled={isSubmitting}
        >
          ❌ Cancel
        </button>
      </div>
    </form>
  );
};

export default TaskForm;