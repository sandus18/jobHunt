import React from 'react'

const EmptyState = ({ icon = 'bi-inbox', title, description, actionLabel, onAction }) => {
  return (
    <div className="text-center py-5">
      <div className="mb-3">
        <i className={`bi ${icon}`} style={{ fontSize: '2.75rem', color: '#c7ccd6' }}></i>
      </div>
      <h5 className="fw-semibold mb-1">{title}</h5>
      {description && <p className="text-muted mb-3">{description}</p>}
      {actionLabel && onAction && (
        <button className="btn btn-jh-primary" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  )
}

export default EmptyState
