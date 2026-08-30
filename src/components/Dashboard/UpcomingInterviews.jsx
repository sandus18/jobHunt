import React from 'react'
import EmptyState from '../Common/EmptyState'

const UpcomingInterviews = ({ interviews }) => {
  const upcoming = [...interviews]
    .filter((i) => new Date(i.date) >= new Date(new Date().toDateString()))
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 5)

  return (
    <div className="jh-card card h-100 p-3 shadow-sm">
      <h6 className="fw-semibold mb-3">Upcoming Interviews</h6>
      {upcoming.length === 0 ? (
        <EmptyState icon="bi-camera-video" title="No upcoming interviews" />
      ) : (
        <ul className="list-unstyled mb-0">
          {upcoming.map((i) => (
            <li key={i.id} className="d-flex justify-content-between align-items-start border-bottom py-2">
              <div>
                <div className="fw-medium">{i.company}</div>
                <div className="text-muted small">{i.jobTitle} • {i.type}</div>
              </div>
              <div className="text-end small text-muted">
                <div>{i.date}</div>
                <div>{i.time}</div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default UpcomingInterviews
