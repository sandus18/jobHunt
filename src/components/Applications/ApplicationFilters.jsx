import React from 'react'

const statuses = [ 'Applied', 'Screening', 'Interview', 'Offer', 'Rejected', 'Withdrawn']
const jobTypes = ['Full Time', 'Part Time',  'Internship']
const workModes = ['Remote', 'On-site', 'Hybrid']

const ApplicationFilters = ({ filters, onChange, onReset }) => {
  const handleChange = (field, value) => {
    onChange({ ...filters, [field]: value })
  }

  return (
    <div className="row g-2">
      <div className="col-6 col-md-3">
        <select
          className="form-select"
          value={filters.status}
          onChange={(e) => handleChange('status', e.target.value)}
        >
          <option value="">All Statuses</option>
          {statuses.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>
      <div className="col-6 col-md-3">
        <select
          className="form-select"
          value={filters.jobType}
          onChange={(e) => handleChange('jobType', e.target.value)}
        >
          <option value="">All Job Types</option>
          {jobTypes.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>
      <div className="col-6 col-md-3">
        <select
          className="form-select"
          value={filters.workMode}
          onChange={(e) => handleChange('workMode', e.target.value)}
        >
          <option value="">All Work Modes</option>
          {workModes.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>
      <div className="col-6 col-md-2">
        <input
          type="date"
          className="form-control"
          value={filters.date}
          onChange={(e) => handleChange('date', e.target.value)}
        />
      </div>
      <div className="col-12 col-md-1">
        <button className="btn btn-light w-100" onClick={onReset} title="Reset filters">
          <i className="bi bi-x-circle"></i>
        </button>
      </div>
    </div>
  )
}

export default ApplicationFilters
