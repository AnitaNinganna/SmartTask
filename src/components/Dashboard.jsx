import { useMemo } from 'react';

const Dashboard = ({ tasks }) => {
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(task => task.status === 'Completed').length;
    const pending = total - completed;
    const inProgress = tasks.filter(task => task.status === 'In Progress').length;
    const toDo = tasks.filter(task => task.status === 'To Do').length;
    const overdue = tasks.filter(task =>
      task.dueDate &&
      new Date(task.dueDate) < new Date() &&
      task.status !== 'Completed'
    ).length;

    const progress = total > 0 ? (completed / total) * 100 : 0;

    const priorities = {
      high: tasks.filter(task => task.priority === 'High').length,
      medium: tasks.filter(task => task.priority === 'Medium').length,
      low: tasks.filter(task => task.priority === 'Low').length,
    };

    const categories = {};
    tasks.forEach(task => {
      if (task.category) {
        categories[task.category] = (categories[task.category] || 0) + 1;
      }
    });

    const recentTasks = tasks
      .filter(task => task.createdAt)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 3);

    const upcomingTasks = tasks
      .filter(task =>
        task.dueDate &&
        new Date(task.dueDate) > new Date() &&
        task.status !== 'Completed'
      )
      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
      .slice(0, 3);

    return {
      total,
      completed,
      pending,
      inProgress,
      toDo,
      overdue,
      progress,
      priorities,
      categories,
      recentTasks,
      upcomingTasks,
    };
  }, [tasks]);

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getDaysUntilDue = (dueDate) => {
    if (!dueDate) return null;
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard">
        <div className="dashboard-header">
          <h2>📊 Task Dashboard</h2>
          <div className="dashboard-subtitle">
            Track your productivity and manage your tasks effectively
          </div>
        </div>

        <div className="summary-cards">
          <div className="summary-card total">
            <div className="card-icon">📋</div>
            <h3>{stats.total}</h3>
            <p>Total Tasks</p>
          </div>
          <div className="summary-card completed">
            <div className="card-icon">✅</div>
            <h3>{stats.completed}</h3>
            <p>Completed</p>
          </div>
          <div className="summary-card in-progress">
            <div className="card-icon">🔄</div>
            <h3>{stats.inProgress}</h3>
            <p>In Progress</p>
          </div>
          <div className="summary-card pending">
            <div className="card-icon">⏳</div>
            <h3>{stats.pending}</h3>
            <p>Pending</p>
          </div>
          <div className="summary-card overdue">
            <div className="card-icon">⚠️</div>
            <h3>{stats.overdue}</h3>
            <p>Overdue</p>
          </div>
        </div>

        <div className="dashboard-grid">
          <div className="progress-section">
            <h3>📈 Overall Progress</h3>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${stats.progress}%` }}
              ></div>
            </div>
            <div className="progress-text">
              <span className="progress-percentage">{Math.round(stats.progress)}%</span>
              <span className="progress-label">Complete</span>
            </div>
          </div>

          <div className="priority-breakdown">
            <h3>🎯 Priority Distribution</h3>
            <div className="priority-bars">
              <div className="priority-bar">
                <span className="priority-label">High</span>
                <div className="bar-container">
                  <div
                    className="bar high"
                    style={{
                      width: `${stats.total > 0 ? (stats.priorities.high / stats.total) * 100 : 0}%`
                    }}
                  ></div>
                </div>
                <span className="priority-count">{stats.priorities.high}</span>
              </div>
              <div className="priority-bar">
                <span className="priority-label">Medium</span>
                <div className="bar-container">
                  <div
                    className="bar medium"
                    style={{
                      width: `${stats.total > 0 ? (stats.priorities.medium / stats.total) * 100 : 0}%`
                    }}
                  ></div>
                </div>
                <span className="priority-count">{stats.priorities.medium}</span>
              </div>
              <div className="priority-bar">
                <span className="priority-label">Low</span>
                <div className="bar-container">
                  <div
                    className="bar low"
                    style={{
                      width: `${stats.total > 0 ? (stats.priorities.low / stats.total) * 100 : 0}%`
                    }}
                  ></div>
                </div>
                <span className="priority-count">{stats.priorities.low}</span>
              </div>
            </div>
          </div>
        </div>

        {Object.keys(stats.categories).length > 0 && (
          <div className="category-breakdown">
            <h3>📂 Category Overview</h3>
            <div className="category-tags">
              {Object.entries(stats.categories).map(([category, count]) => (
                <span key={category} className="category-tag">
                  {category} ({count})
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="recent-activity">
          <div className="activity-section">
            <h3>🕒 Recent Tasks</h3>
            {stats.recentTasks.length > 0 ? (
              <div className="activity-list">
                {stats.recentTasks.map(task => (
                  <div key={task.id} className="activity-item">
                    <div className="activity-icon">
                      {task.status === 'Completed' ? '✅' :
                       task.status === 'In Progress' ? '🔄' : '📝'}
                    </div>
                    <div className="activity-content">
                      <div className="activity-title">{task.title}</div>
                      <div className="activity-meta">
                        {formatDate(task.createdAt)} • {task.priority} Priority
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-activity">No recent tasks</p>
            )}
          </div>

          <div className="activity-section">
            <h3>📅 Upcoming Deadlines</h3>
            {stats.upcomingTasks.length > 0 ? (
              <div className="activity-list">
                {stats.upcomingTasks.map(task => {
                  const daysLeft = getDaysUntilDue(task.dueDate);
                  return (
                    <div key={task.id} className="activity-item">
                      <div className="activity-icon">
                        {daysLeft <= 1 ? '🚨' : daysLeft <= 3 ? '⚠️' : '📅'}
                      </div>
                      <div className="activity-content">
                        <div className="activity-title">{task.title}</div>
                        <div className="activity-meta">
                          Due {formatDate(task.dueDate)} • {daysLeft} day{daysLeft !== 1 ? 's' : ''} left
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="no-activity">No upcoming deadlines</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;