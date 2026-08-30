import React from 'react'

const statusColors = {
  Wishlist: '#94a3b8',
  Applied: '#3b82f6',
  Screening: '#f4a340',
  Interview: '#f59e0b',
  Offer: '#22c55e',
  Rejected: '#ef4444',
  Withdrawn: '#6b7280',
}

const ApplicationStatusChart = ({ applications }) => {
  const statuses = ['Applied', 'Screening', 'Interview', 'Offer', 'Rejected']
  const total = applications.length || 1

  return (
    <div className="jh-card card h-100 p-3 shadow-sm">
      <h6 className="fw-semibold mb-3">Application Status Breakdown</h6>
      {statuses.map((status) => {
        const count = applications.filter((a) => a.status === status).length
        const pct = Math.round((count / total) * 100)
        return (
          <div key={status} className="mb-3">
            <div className="d-flex justify-content-between small mb-1">
              <span>{status}</span>
              <span className="text-muted">{count}</span>
            </div>
            <div className="progress" style={{ height: 8 }}>
              <div
                className="progress-bar"
                role="progressbar"
                style={{ width: `${pct}%`, backgroundColor: statusColors[status] }}
                aria-valuenow={pct}
                aria-valuemin="0"
                aria-valuemax="100"
              ></div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default ApplicationStatusChart
