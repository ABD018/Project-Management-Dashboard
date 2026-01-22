import React from 'react';
import './Sidebar.css';
import { projects } from '../data/projectData';

export default function Sidebar({ currentView, setCurrentView }) {
  const menuItems = [
    { id: 'dashboard', icon: '📊', label: 'Dashboard' },
    { id: 'board', icon: '📋', label: 'Board' },
    { id: 'calendar', icon: '📅', label: 'Calendar' },
    { id: 'team', icon: '👥', label: 'Team' },
    { id: 'settings', icon: '⚙️', label: 'Settings' }
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <span className="logo-icon">✨</span>
          <span className="logo-text">TaskFlow</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section">
          <p className="nav-section-title">MENU</p>
          {menuItems.map(item => (
            <button
              key={item.id}
              className={`nav-item ${currentView === item.id ? 'active' : ''}`}
              onClick={() => setCurrentView(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="nav-section">
          <div className="section-header">
            <p className="nav-section-title">PROJECTS</p>
            <button className="add-btn">+</button>
          </div>
          
          <div className="projects-list">
            {projects.map(project => (
              <button key={project.id} className="project-item">
                <span className="project-icon">{project.icon}</span>
                <div className="project-info">
                  <span className="project-name">{project.name}</span>
                  <span className="project-tasks">{project.tasks} tasks</span>
                </div>
                <div className="project-progress" style={{ backgroundColor: project.color }}>
                  {project.progress}%
                </div>
              </button>
            ))}
          </div>
        </div>
      </nav>

      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="avatar">A</div>
          <div className="user-info">
            <p className="user-name">Aman</p>
            <p className="user-role">Project Manager</p>
          </div>
        </div>
      </div>
    </aside>
  );
}