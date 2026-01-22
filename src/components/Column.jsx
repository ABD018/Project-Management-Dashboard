import React from 'react';
import { Droppable } from '@hello-pangea/dnd';
import TaskCard from './TaskCard';
import './Column.css';

export default function Column({ column, tasks }) {
  return (
    <div className="column">
      <div className="column-header">
        <div className="column-title-section">
          <div className="column-indicator" style={{ backgroundColor: column.color }}></div>
          <h3 className="column-title">{column.title}</h3>
          <span className="task-count">{tasks.length}</span>
        </div>
        <button className="column-menu-btn">⋯</button>
      </div>

      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            className={`task-list ${snapshot.isDraggingOver ? 'dragging-over' : ''}`}
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {tasks.map((task, index) => (
              <TaskCard key={task.id} task={task} index={index} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>

      <button className="add-task-btn">
        <span>➕</span>
        <span>Add Task</span>
      </button>
    </div>
  );
}