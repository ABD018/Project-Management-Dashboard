import React from 'react';
import './Dashboard.css';
import { teamMembers, activityLog } from '../data/projectData';

export default function Dashboard({ tasks, columns }) {
  // Calculate stats
  const totalTasks = Object.keys(tasks).length;
  const completedTasks = columns['done'].taskIds.length;
  const inProgressTasks = columns['inprogress'].taskIds.length;
  const todoTasks = columns['todo'].taskIds.length;
  const completionRate = Math.round((completedTasks / totalTasks) * 100);

  const stats = [
    { id: 1, label: 'Total Tasks', value: totalTasks, icon: '📋', color: '#6366f1', change: '+12%' },
    { id: 2, label: 'Completed', value: completedTasks, icon: '✅', color: '#10b981', change: '+8%' },
    { id: 3, label: 'In Progress', value: inProgressTasks, icon: '⏳', color: '#f59e0b', change: '+5%' },
    { id: 4, label: 'Completion Rate', value: `${completionRate}%`, icon: '📈', color: '#8b5cf6', change: '+15%' }
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Dashboard Overview</h1>
        <div className="date-range">
          <span>📅</span>
          <span>Jan 1 - Jan 31, 2026</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={stat.id} className="stat-card" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="stat-icon" style={{ backgroundColor: stat.color }}>
              {stat.icon}
            </div>
            <div className="stat-content">
              <p className="stat-label">{stat.label}</p>
              <h3 className="stat-value">{stat.value}</h3>
              <span className="stat-change positive">{stat.change}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Progress Section */}
      <div className="progress-section">
        <div className="progress-card">
          <h3 className="card-title">Project Progress</h3>
          <div className="progress-bars">
            <div className="progress-item">
              <div className="progress-header">
                <span className="progress-label">To Do</span>
                <span className="progress-value">{todoTasks} tasks</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${(todoTasks/totalTasks)*100}%`, backgroundColor: '#6366f1' }}></div>
              </div>
            </div>

            <div className="progress-item">
              <div className="progress-header">
                <span className="progress-label">In Progress</span>
                <span className="progress-value">{inProgressTasks} tasks</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${(inProgressTasks/totalTasks)*100}%`, backgroundColor: '#f59e0b' }}></div>
              </div>
            </div>

            <div className="progress-item">
              <div className="progress-header">
                <span className="progress-label">Completed</span>
                <span className="progress-value">{completedTasks} tasks</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${(completedTasks/totalTasks)*100}%`, backgroundColor: '#10b981' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Members */}
        <div className="team-card">
          <div className="card-header">
            <h3 className="card-title">Team Members</h3>
            <button className="view-all-btn">View All →</button>
          </div>
          <div className="team-list">
            {teamMembers.map((member, index) => (
              <div key={member.id} className="team-member" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="member-avatar">{member.avatar}</div>
                <div className="member-info">
                  <p className="member-name">{member.name}</p>
                  <p className="member-role">{member.role}</p>
                </div>
                <span className="member-tasks">{member.tasksCount} tasks</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Activity Log */}
      <div className="activity-card">
        <h3 className="card-title">Recent Activity</h3>
        <div className="activity-list">
          {activityLog.map((activity, index) => (
            <div key={activity.id} className="activity-item" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="activity-dot"></div>
              <div className="activity-content">
                <p className="activity-text">
                  <strong>{activity.user}</strong> {activity.action} <span className="activity-task">"{activity.task}"</span>
                </p>
                <p className="activity-time">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}