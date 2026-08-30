import React from 'react'
import { Link } from 'react-router-dom'

const statusStyles = {
  Pending: 'bg-warning-subtle text-warning-emphasis',
  Completed: 'bg-success-subtle text-success-emphasis',
  Overdue: 'bg-danger-subtle text-danger-emphasis',
}

const FollowUpCard = ({ followUp, onComplete, onEdit, onDelete }) => {
  const { id, company, jobTitle, followUpDate, type, notes, status, applicationId } = followUp

  return (
    <div className="col-md-6 col-xl-4">
      <div className="jh-card card h-100 p-3 shadow-sm">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div>
            <h6 className="fw-semibold mb-0">{company}</h6>
            <div className="text-muted small">{jobTitle}</div>
          </div>
          <span className={`badge rounded-pill ${statusStyles[status] || 'bg-light'}`}>{status}</span>
        </div>
        <div className="text-muted small mb-1"><i className="bi bi-calendar-event me-1"></i>{followUpDate}</div>
        <div className="text-muted small mb-2"><i className="bi bi-tag me-1"></i>{type}</div>
        {notes && <p className="small mb-3">{notes}</p>}

        <div className="d-flex flex-wrap gap-2 mt-auto pt-2 border-top">
          {status !== 'Completed' && (
            <button className="btn btn-sm btn-jh-primary" onClick={() => onComplete(id)}>
              Mark Complete
            </button>
          )}
          <button className="btn btn-sm btn-light" onClick={() => onEdit(followUp)}>
            Edit
          </button>
          <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(id)}>
            Delete
          </button>
          {applicationId && (
            <Link to={`/applications/${applicationId}`} className="btn btn-sm btn-outline-secondary">
              View Application
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

export default FollowUpCard
