import React from 'react';
import Column from './Column';
import './Board.css';

export default function Board({ columns, tasks }) {
  const columnOrder = ['todo', 'inprogress', 'review', 'done'];

  return (
    <div className="board-container">
      <div className="board-header">
        <h1 className="board-title">Project Board</h1>
        <div className="board-actions">
          <button className="filter-btn">🔽 Filter</button>
          <button className="view-btn">📊 View</button>
        </div>
      </div>

      <div className="board">
        {columnOrder.map(columnId => {
          const column = columns[columnId];
          const columnTasks = column.taskIds.map(taskId => tasks[taskId]);

          return (
            <Column
              key={column.id}
              column={column}
              tasks={columnTasks}
            />
          );
        })}
      </div>
    </div>
  );
}