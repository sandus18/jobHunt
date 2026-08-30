import React from 'react'
import { Link } from 'react-router-dom'
import ApplicationStatus from './ApplicationStatus'

const ApplicationCard = ({ application }) => {
  const { id, company, jobTitle, location, workMode, salary, appliedDate, status, followUpDate } = application

  return (
    <div className="col-md-6 col-xl-4">
      <div className="jh-card card h-100 p-3 shadow-sm">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div>
            <h6 className="fw-semibold mb-0">{company}</h6>
            <div className="text-muted small">{jobTitle}</div>
          </div>
          <ApplicationStatus status={status} />
        </div>

        <div className="d-flex flex-wrap gap-2 text-muted small mb-2">
          {location && <span><i className="bi bi-geo-alt me-1"></i>{location}</span>}
          {workMode && <span><i className="bi bi-house me-1"></i>{workMode}</span>}
          {salary && <span><i className="bi bi-cash-coin me-1"></i>{salary}</span>}
        </div>

        <div className="text-muted small mb-2">
          Applied: {appliedDate || '—'}
        </div>

        {followUpDate && (
          <div className="text-muted small mb-3">
            Follow-up: {followUpDate}
          </div>
        )}

        <div className="d-flex gap-2 mt-auto pt-2 border-top">
          <Link to={`/applications/${id}`} className="btn btn-sm btn-jh-outline flex-fill">
            View Details
          </Link>
          <Link to={`/applications/${id}/edit`} className="btn btn-sm btn-light flex-fill">
            Edit
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ApplicationCard
