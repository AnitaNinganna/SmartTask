import { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    const storedTasks = localStorage.getItem('tasks');
    return storedTasks ? JSON.parse(storedTasks) : [];
  });
  const [filterStatus, setFilterStatus] = useState(() => {
    const storedFilters = localStorage.getItem('filters');
    return storedFilters ? JSON.parse(storedFilters).status || 'All' : 'All';
  });
  const [filterPriority, setFilterPriority] = useState(() => {
    const storedFilters = localStorage.getItem('filters');
    return storedFilters ? JSON.parse(storedFilters).priority || 'All' : 'All';
  });
  const [filterCategory, setFilterCategory] = useState(() => {
    const storedFilters = localStorage.getItem('filters');
    return storedFilters ? JSON.parse(storedFilters).category || 'All' : 'All';
  });
  const [sortBy, setSortBy] = useState(() => {
    const storedFilters = localStorage.getItem('filters');
    return storedFilters ? JSON.parse(storedFilters).sort || 'none' : 'none';
  });
  const [message, setMessage] = useState('');
  const [showHelp, setShowHelp] = useState(false);
  const [searchTerm, setSearchTerm] = useState(() => {
    const storedFilters = localStorage.getItem('filters');
    return storedFilters ? JSON.parse(storedFilters).search || '' : '';
  });
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true';
  });
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const addTask = (task) => {
    if (editingTask) {
      // Edit existing task
      setTasks(tasks.map(t => t.id === editingTask.id ? { ...task, id: editingTask.id, createdAt: editingTask.createdAt } : t));
      setMessage('Task updated successfully!');
    } else {
      // Add new task
      setTasks([...tasks, task]);
      setMessage('Task added successfully!');
    }
    setTimeout(() => setMessage(''), 3000);
    setShowTaskModal(false);
    setEditingTask(null);
  };

  const openAddModal = () => {
    setEditingTask(null);
    setShowTaskModal(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setShowTaskModal(true);
  };

  const closeModal = () => {
    setShowTaskModal(false);
    setEditingTask(null);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const changeStatus = (id, status) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, status } : task));
  };

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case 'n':
            e.preventDefault();
            openAddModal();
            break;
          case 'f':
            e.preventDefault();
            document.querySelector('.search-input')?.focus();
            break;
          case 'd':
            e.preventDefault();
            setDarkMode(prev => !prev);
            break;
          case 's': {
            e.preventDefault();
            const dataStr = JSON.stringify(tasks, null, 2);
            const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
            const exportFileDefaultName = 'tasks.json';
            const linkElement = document.createElement('a');
            linkElement.setAttribute('href', dataUri);
            linkElement.setAttribute('download', exportFileDefaultName);
            linkElement.click();
            break;
          }
          default:
            break;
        }
      }

      // ESC key to close modal
      if (e.key === 'Escape' && showTaskModal) {
        closeModal();
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [tasks, showTaskModal]);

  const addSampleTasks = () => {
    const samples = [
      { id: 1, title: 'Complete project report', description: 'Finish the quarterly report', priority: 'High', category: 'Work', dueDate: '2026-02-25', status: 'To Do', createdAt: new Date().toISOString() },
      { id: 2, title: 'Buy groceries', description: 'Milk, bread, eggs', priority: 'Medium', category: 'Personal', dueDate: '2026-02-20', status: 'In Progress', createdAt: new Date().toISOString() },
      { id: 3, title: 'Call dentist', description: 'Schedule appointment', priority: 'Low', category: 'General', dueDate: '2026-02-22', status: 'Completed', createdAt: new Date().toISOString() },
    ];
    setTasks(samples);
    setMessage('Sample tasks added!');
    setTimeout(() => setMessage(''), 3000);
  };

  const exportTasks = () => {
    const dataStr = JSON.stringify(tasks, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = 'tasks.json';
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const importTasks = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedTasks = JSON.parse(e.target.result);
          if (Array.isArray(importedTasks)) {
            setTasks([...tasks, ...importedTasks.map(task => ({ ...task, id: Date.now() + Math.random() }))]);
            setMessage('Tasks imported successfully!');
            setTimeout(() => setMessage(''), 3000);
          } else {
            setMessage('Invalid file format!');
            setTimeout(() => setMessage(''), 3000);
          }
        } catch {
          setMessage('Error importing tasks!');
          setTimeout(() => setMessage(''), 3000);
        }
      };
      reader.readAsText(file);
    }
  };

  const clearAllTasks = () => {
    if (window.confirm('Are you sure you want to delete all tasks? This action cannot be undone.')) {
      setTasks([]);
      setMessage('All tasks cleared!');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  return (
    <div className={`app ${darkMode ? 'dark-mode' : ''}`}>
      <h1>Smart Task Management Dashboard</h1>
      <div className="header-actions">
        <button onClick={toggleDarkMode} className="dark-mode-toggle">
          {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
        <button onClick={() => setShowHelp(true)} className="help-btn">❓ Help</button>
      </div>
      {message && (
        <div className={`message ${message.includes('Error') || message.includes('Invalid') ? 'error' : 'success'}`}>
          {message}
          <button onClick={() => setMessage('')} className="message-close">×</button>
        </div>
      )}
      <Dashboard tasks={tasks} />
      <div className="actions">
        <button onClick={openAddModal} className="add-task-btn">➕ Add New Task</button>
        <button onClick={addSampleTasks} className="sample-btn">Add Sample Tasks</button>
        <button onClick={exportTasks} className="export-btn">Export Tasks</button>
        <label className="import-btn">
          Import Tasks
          <input type="file" accept=".json" onChange={importTasks} style={{ display: 'none' }} />
        </label>
        <button onClick={clearAllTasks} className="clear-all-btn">Clear All Tasks</button>
      </div>
      <div className="filters">
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="All">All Status</option>
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
        <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}>
          <option value="All">All Priority</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
        <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
          <option value="All">All Categories</option>
          <option value="General">General</option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Urgent">Urgent</option>
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="none">No Sort</option>
          <option value="dueDate">Sort by Due Date</option>
          <option value="priority">Sort by Priority</option>
          <option value="createdAt">Sort by Created Date</option>
          <option value="title">Sort by Title</option>
        </select>
        <button onClick={() => {
          setFilterStatus('All');
          setFilterPriority('All');
          setFilterCategory('All');
          setSortBy('none');
          setSearchTerm('');
        }} className="clear-filters">Clear Filters</button>
      </div>
      <TaskList
        tasks={tasks}
        onEdit={openEditModal}
        onDelete={deleteTask}
        onStatusChange={changeStatus}
        filterStatus={filterStatus}
        filterPriority={filterPriority}
        filterCategory={filterCategory}
        sortBy={sortBy}
        searchTerm={searchTerm}
      />
      {showHelp && (
        <div className="help-modal-overlay" onClick={() => setShowHelp(false)}>
          <div className="help-modal" onClick={e => e.stopPropagation()}>
            <h3>Keyboard Shortcuts</h3>
            <ul>
              <li><kbd>Ctrl+N</kbd> - Open add task modal</li>
              <li><kbd>Ctrl+F</kbd> - Focus on search</li>
              <li><kbd>Ctrl+D</kbd> - Toggle dark mode</li>
              <li><kbd>Ctrl+S</kbd> - Export tasks</li>
            </ul>
            <button onClick={() => setShowHelp(false)}>Close</button>
          </div>
        </div>
      )}
      {showTaskModal && (
        <div className="task-modal-overlay" onClick={closeModal}>
          <div className="task-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingTask ? 'Edit Task' : 'Add New Task'}</h2>
              <button onClick={closeModal} className="modal-close" aria-label="Close modal">×</button>
            </div>
            <TaskForm
              onAddTask={addTask}
              onCancel={closeModal}
              editingTask={editingTask}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
