import React from 'react'

const NoteCard = ({ note, applicationLabel, onEdit, onDelete }) => {
  return (
    <div className="col-md-6 col-xl-4">
      <div className="jh-card card h-100 p-3 shadow-sm">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h6 className="fw-semibold mb-0">{note.title}</h6>
          <div className="dropdown">
            <button className="btn btn-sm btn-light" data-bs-toggle="dropdown">
              <i className="bi bi-three-dots-vertical"></i>
            </button>
            <ul className="dropdown-menu dropdown-menu-end">
              <li><button className="dropdown-item" onClick={() => onEdit(note)}>Edit</button></li>
              <li><button className="dropdown-item text-danger" onClick={() => onDelete(note.id)}>Delete</button></li>
            </ul>
          </div>
        </div>
        <p className="text-muted small mb-3" style={{ whiteSpace: 'pre-wrap' }}>{note.content}</p>
        {applicationLabel && (
          <span className="badge bg-light text-dark border mb-2 align-self-start">
            <i className="bi bi-link-45deg me-1"></i>{applicationLabel}
          </span>
        )}
        <div className="text-muted mt-auto pt-2 border-top" style={{ fontSize: '0.75rem' }}>
          Updated {note.updatedAt}
        </div>
      </div>
    </div>
  )
}

export default NoteCard
