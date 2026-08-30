import React from 'react'
import { Link } from 'react-router-dom'
import EmptyState from '../Common/EmptyState'
import ApplicationStatus from '../Applications/ApplicationStatus'

const RecentApplications = ({ applications }) => {
  const recent = [...applications]
    .sort((a, b) => new Date(b.appliedDate || b.createdAt) - new Date(a.appliedDate || a.createdAt))
    .slice(0, 5)

  return (
    <div className="jh-card card h-100 p-3 shadow-sm">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h6 className="fw-semibold mb-0">Recent Applications</h6>
        <Link to="/applications" className="small text-decoration-none" style={{ color: '#0f9b8e' }}>
          View all
        </Link>
      </div>
      {recent.length === 0 ? (
        <EmptyState icon="bi-briefcase" title="No applications yet" description="Start tracking your job search." />
      ) : (
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr className="text-muted small">
                <th>Company</th>
                <th>Job Title</th>
                <th>Applied Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((app) => (
                <tr key={app.id} className="cursor-pointer">
                  <td>
                    <Link to={`/applications/${app.id}`} className="text-decoration-none text-dark fw-medium">
                      {app.company}
                    </Link>
                  </td>
                  <td>{app.jobTitle}</td>
                  <td>{app.appliedDate || '—'}</td>
                  <td><ApplicationStatus status={app.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default RecentApplications
