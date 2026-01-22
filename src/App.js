import React, { useState } from 'react';
import { DragDropContext } from '@hello-pangea/dnd';
import './App.css';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Board from './components/Board';
import Dashboard from './components/Dashboard';
import { initialColumns, initialTasks } from './data/projectData';

function App() {
  const [columns, setColumns] = useState(initialColumns);
  const [tasks, setTasks] = useState(initialTasks);
  const [currentView, setCurrentView] = useState('board');
  const [darkMode, setDarkMode] = useState(false);

  const onDragEnd = (result) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    const startColumn = columns[source.droppableId];
    const finishColumn = columns[destination.droppableId];

    if (startColumn === finishColumn) {
      const newTaskIds = Array.from(startColumn.taskIds);
      newTaskIds.splice(source.index, 1);
      newTaskIds.splice(destination.index, 0, draggableId);

      const newColumn = {
        ...startColumn,
        taskIds: newTaskIds
      };

      setColumns({
        ...columns,
        [newColumn.id]: newColumn
      });
    } else {
      const startTaskIds = Array.from(startColumn.taskIds);
      startTaskIds.splice(source.index, 1);
      const newStartColumn = {
        ...startColumn,
        taskIds: startTaskIds
      };

      const finishTaskIds = Array.from(finishColumn.taskIds);
      finishTaskIds.splice(destination.index, 0, draggableId);
      const newFinishColumn = {
        ...finishColumn,
        taskIds: finishTaskIds
      };

      setColumns({
        ...columns,
        [newStartColumn.id]: newStartColumn,
        [newFinishColumn.id]: newFinishColumn
      });
    }
  };

  return (
    <div className={`app ${darkMode ? 'dark-mode' : ''}`}>
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      
      <div className="main-container">
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />
        
        <div className="content-area">
          {currentView === 'board' && (
            <DragDropContext onDragEnd={onDragEnd}>
              <Board columns={columns} tasks={tasks} />
            </DragDropContext>
          )}
          
          {currentView === 'dashboard' && (
            <Dashboard tasks={tasks} columns={columns} />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;