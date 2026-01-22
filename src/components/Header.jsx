import React, { useState } from 'react';
import './Header.css';

export default function Header({ darkMode, setDarkMode }) {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-btn">
          <span>☰</span>
        </button>
        
        <div className="breadcrumb">
          <span>Projects</span>
          <span className="separator">/</span>
          <span className="current">Website Redesign</span>
        </div>
      </div>

      <div className="header-center">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search tasks, projects, team..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <kbd className="shortcut">⌘K</kbd>
        </div>
      </div>

      <div className="header-right">
        <button 
          className="icon-btn theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
        >
          <span>{darkMode ? '☀️' : '🌙'}</span>
        </button>
        
        <button className="icon-btn notification-btn">
          <span>🔔</span>
          <span className="badge">3</span>
        </button>
        
        <button className="icon-btn">
          <span>⚙️</span>
        </button>
        
        <button className="primary-btn">
          <span>➕</span>
          <span>New Task</span>
        </button>
      </div>
    </header>
  );
}