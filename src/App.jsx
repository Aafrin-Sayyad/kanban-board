import { useState, useEffect } from 'react'
import {
  DndContext,
  DragOverlay,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import { arrayMove } from '@dnd-kit/sortable'
import Column from './components/Column'
import TaskCard from './components/TaskCard'
import AddTaskForm from './components/AddTaskForm'
import './App.css'

const COLUMNS = ['To Do', 'In Progress', 'Done']

const generateId = () => `task_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`

const loadFromStorage = () => {
  try {
    const saved = localStorage.getItem('kanban_tasks')
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

export default function App() {
  const [tasks, setTasks] = useState(loadFromStorage)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTask, setActiveTask] = useState(null)

  useEffect(() => {
    localStorage.setItem('kanban_tasks', JSON.stringify(tasks))
  }, [tasks])

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  )

  const addTask = (text, priority) => {
    const newTask = {
      id: generateId(),
      text,
      priority,
      column: 'To Do',
      createdAt: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
    }
    setTasks(prev => [newTask, ...prev])
  }

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  const updateTaskText = (id, newText) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, text: newText } : t))
  }

  const moveTask = (id, targetColumn) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, column: targetColumn } : t))
  }

  const handleDragStart = (event) => {
    const task = tasks.find(t => t.id === event.active.id)
    setActiveTask(task)
  }

  const handleDragOver = (event) => {
    const { active, over } = event
    if (!over) return

    const activeId = active.id
    const overId = over.id

    // If over a column directly
    if (COLUMNS.includes(overId)) {
      setTasks(prev =>
        prev.map(t => t.id === activeId ? { ...t, column: overId } : t)
      )
      return
    }

    // If over another task
    const overTask = tasks.find(t => t.id === overId)
    if (overTask && overTask.column !== tasks.find(t => t.id === activeId)?.column) {
      setTasks(prev =>
        prev.map(t => t.id === activeId ? { ...t, column: overTask.column } : t)
      )
    }
  }

  const handleDragEnd = (event) => {
    const { active, over } = event
    setActiveTask(null)
    if (!over) return

    const activeId = active.id
    const overId = over.id

    if (activeId === overId) return

    // Reorder within column
    const activeTask = tasks.find(t => t.id === activeId)
    const overTask = tasks.find(t => t.id === overId)

    if (overTask && activeTask.column === overTask.column) {
      const columnTasks = tasks.filter(t => t.column === activeTask.column)
      const otherTasks = tasks.filter(t => t.column !== activeTask.column)
      const oldIdx = columnTasks.findIndex(t => t.id === activeId)
      const newIdx = columnTasks.findIndex(t => t.id === overId)
      const reordered = arrayMove(columnTasks, oldIdx, newIdx)
      setTasks([...otherTasks, ...reordered])
    }
  }

  const filteredTasks = tasks.filter(t =>
    t.text.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getColumnTasks = (col) => filteredTasks.filter(t => t.column === col)

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-ornament">✦ ✦ ✦</div>
        <h1 className="app-title">The Task Register</h1>
        <p className="app-subtitle">A Board for the Organized Mind</p>
        <div className="header-ornament">✦ ✦ ✦</div>
      </header>

      {/* Controls */}
      <div className="controls-bar">
        <div className="search-wrap">
          <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            className="search-input"
            type="text"
            placeholder="Search tasks…"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="search-clear" onClick={() => setSearchQuery('')}>✕</button>
          )}
        </div>
        <div className="task-count">
          {searchQuery
            ? `${filteredTasks.length} of ${tasks.length} entries`
            : `${tasks.length} ${tasks.length === 1 ? 'entry' : 'entries'} in ledger`}
        </div>
      </div>

      {/* Add Task Form */}
      <AddTaskForm onAdd={addTask} />

      {/* Board */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <main className="board">
          {COLUMNS.map(col => (
            <Column
              key={col}
              id={col}
              title={col}
              tasks={getColumnTasks(col)}
              allColumns={COLUMNS}
              onDelete={deleteTask}
              onUpdate={updateTaskText}
              onMove={moveTask}
              isFiltering={!!searchQuery}
            />
          ))}
        </main>

        <DragOverlay>
          {activeTask ? (
            <TaskCard
              task={activeTask}
              allColumns={COLUMNS}
              onDelete={() => {}}
              onUpdate={() => {}}
              onMove={() => {}}
              isDragging
            />
          ) : null}
        </DragOverlay>
      </DndContext>

      <footer className="app-footer">
        <span>§ Kanban Register — Built with React & Vite §</span>
      </footer>
    </div>
  )
}
