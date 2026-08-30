import React from 'react'
import { Link } from 'react-router-dom'
import EmptyState from '../Common/EmptyState'

const FollowUpCard = ({ followUps }) => {
  const pending = followUps.filter((f) => f.status === 'Pending').slice(0, 5)

  return (
    <div className="jh-card card h-100 p-3 shadow-sm">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h6 className="fw-semibold mb-0">Pending Follow-ups</h6>
        <Link to="/follow-ups" className="small text-decoration-none" style={{ color: '#0f9b8e' }}>
          View all
        </Link>
      </div>
      {pending.length === 0 ? (
        <EmptyState icon="bi-bell" title="No pending follow-ups" />
      ) : (
        <ul className="list-unstyled mb-0">
          {pending.map((f) => (
            <li key={f.id} className="d-flex justify-content-between align-items-center border-bottom py-2">
              <div>
                <div className="fw-medium">{f.company}</div>
                <div className="text-muted small">{f.jobTitle}</div>
              </div>
              <span className="badge bg-warning-subtle text-warning-emphasis">{f.followUpDate}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default FollowUpCard
