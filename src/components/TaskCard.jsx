import React from 'react';
import { Draggable } from '@hello-pangea/dnd';
import './TaskCard.css';

export default function TaskCard({ task, index }) {
  const getPriorityColor = (priority) => {
    const colors = {
      high: '#ef4444',
      medium: '#f59e0b',
      low: '#10b981'
    };
    return colors[priority] || '#94a3b8';
  };

  const getDaysLeft = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Overdue';
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    return `${diffDays} days`;
  };

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          className={`task-card ${snapshot.isDragging ? 'dragging' : ''}`}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          <div className="task-header">
            <div className="task-priority" style={{ backgroundColor: getPriorityColor(task.priority) }}>
              {task.priority}
            </div>
            <button className="task-menu">⋯</button>
          </div>

          <h4 className="task-title">{task.title}</h4>
          <p className="task-description">{task.description}</p>

          <div className="task-tags">
            {task.tags.map(tag => (
              <span key={tag} className="task-tag">{tag}</span>
            ))}
          </div>

          <div className="task-footer">
            <div className="task-assignee">
              <div className="assignee-avatar">{task.avatar}</div>
              <span className="assignee-name">{task.assignee}</span>
            </div>
            
            <div className="task-due-date">
              <span className="calendar-icon">📅</span>
              <span className="due-date-text">{getDaysLeft(task.dueDate)}</span>
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
}