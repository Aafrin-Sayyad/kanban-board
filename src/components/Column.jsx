import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import TaskCard from './TaskCard'
import './Column.css'

const COLUMN_ICONS = {
  'To Do': '○',
  'In Progress': '◑',
  'Done': '●',
}

const COLUMN_NUMERALS = {
  'To Do': 'I',
  'In Progress': 'II',
  'Done': 'III',
}

export default function Column({ id, title, tasks, allColumns, onDelete, onUpdate, onMove, isFiltering }) {
  const { setNodeRef, isOver } = useDroppable({ id })

  return (
    <div className={`column ${isOver ? 'column--over' : ''}`}>
      <div className="column-header">
        <span className="column-numeral">{COLUMN_NUMERALS[title]}</span>
        <div className="column-title-wrap">
          <span className="column-icon">{COLUMN_ICONS[title]}</span>
          <h2 className="column-title">{title}</h2>
        </div>
        <span className="column-count">{tasks.length}</span>
      </div>
      <div className="column-divider" />

      <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
        <div className="column-body" ref={setNodeRef}>
          {tasks.length === 0 ? (
            <div className="column-empty">
              <span>{isFiltering ? '— no matches —' : '— no entries —'}</span>
            </div>
          ) : (
            tasks.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                allColumns={allColumns}
                onDelete={onDelete}
                onUpdate={onUpdate}
                onMove={onMove}
              />
            ))
          )}
        </div>
      </SortableContext>
    </div>
  )
}
