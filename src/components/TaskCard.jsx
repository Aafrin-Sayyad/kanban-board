import { useState } from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import './TaskCard.css'

const PRIORITY_LABELS = { High: 'H', Medium: 'M', Low: 'L' }

export default function TaskCard({ task, allColumns, onDelete, onUpdate, onMove, isDragging }) {
  const [editing, setEditing] = useState(false)
  const [editText, setEditText] = useState(task.text)

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({ id: task.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isSortableDragging ? 0.3 : 1,
  }

  const saveEdit = () => {
    const trimmed = editText.trim()
    if (trimmed) onUpdate(task.id, trimmed)
    else setEditText(task.text)
    setEditing(false)
  }

  const handleKey = (e) => {
    if (e.key === 'Enter') saveEdit()
    if (e.key === 'Escape') { setEditText(task.text); setEditing(false) }
  }

  const otherColumns = allColumns.filter(c => c !== task.column)

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`task-card priority-border-${task.priority.toLowerCase()} ${isDragging ? 'task-card--dragging' : ''}`}
    >
      {/* Drag Handle */}
      <div className="drag-handle" {...attributes} {...listeners} title="Drag to move">
        ⠿
      </div>

      <div className="task-body">
        {/* Priority badge */}
        <span className={`task-priority priority-${task.priority.toLowerCase()}`}>
          {PRIORITY_LABELS[task.priority]} · {task.priority}
        </span>

        {/* Text / Edit */}
        {editing ? (
          <textarea
            className="task-edit-input"
            value={editText}
            onChange={e => setEditText(e.target.value)}
            onBlur={saveEdit}
            onKeyDown={handleKey}
            autoFocus
            rows={2}
          />
        ) : (
          <p
            className="task-text"
            onClick={() => setEditing(true)}
            title="Click to edit"
          >
            {task.text}
          </p>
        )}

        {/* Date */}
        <span className="task-date">{task.createdAt}</span>

        {/* Actions */}
        <div className="task-actions">
          {otherColumns.map(col => (
            <button
              key={col}
              className="btn-move"
              onClick={() => onMove(task.id, col)}
            >
              → {col}
            </button>
          ))}
          <button className="btn-delete" onClick={() => onDelete(task.id)} title="Delete task">
            ✕
          </button>
        </div>
      </div>
    </div>
  )
}
