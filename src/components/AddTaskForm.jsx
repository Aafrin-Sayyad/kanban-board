import { useState } from 'react'
import './AddTaskForm.css'

export default function AddTaskForm({ onAdd }) {
  const [text, setText] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [open, setOpen] = useState(false)

  const handleSubmit = () => {
    const trimmed = text.trim()
    if (!trimmed) return
    onAdd(trimmed, priority)
    setText('')
    setPriority('Medium')
  }

  const handleKey = (e) => {
    if (e.key === 'Enter') handleSubmit()
  }

  return (
    <div className="add-form-wrap">
      {!open ? (
        <button className="add-toggle-btn" onClick={() => setOpen(true)}>
          <span className="plus-icon">+</span> Add New Entry
        </button>
      ) : (
        <div className="add-form">
          <div className="add-form-title">— New Ledger Entry —</div>
          <div className="add-form-row">
            <input
              className="add-input"
              type="text"
              placeholder="Describe the task…"
              value={text}
              onChange={e => setText(e.target.value)}
              onKeyDown={handleKey}
              autoFocus
            />
            <select
              className="priority-select"
              value={priority}
              onChange={e => setPriority(e.target.value)}
            >
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="Low">Low Priority</option>
            </select>
          </div>
          <div className="priority-preview">
            <span className={`priority-badge priority-${priority.toLowerCase()}`}>
              {priority}
            </span>
            <span className="priority-hint"> </span>
          </div>
          <div className="add-form-actions">
            <button className="btn-add" onClick={handleSubmit}>
              ✦ Record Entry
            </button>
            <button className="btn-cancel" onClick={() => { setOpen(false); setText('') }}>
              Discard
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
