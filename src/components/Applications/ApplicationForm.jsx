import React, { useState } from 'react'

const emptyForm = {
  company: '',
  jobTitle: '',
  location: '',
  jobType: 'Full Time',
  workMode: 'Remote',
  salary: '',
  appliedDate: '',
  jobUrl: '',
  source: '',
  status: 'Applied',
  recruiterName: '',
  recruiterEmail: '',
  followUpDate: '',
  notes: '',
}

const ApplicationForm = ({ initialData, onSubmit, onCancel, submitting }) => {
  const [form, setForm] = useState(() => {
    if (!initialData) return emptyForm
    return {
      company: initialData.company || '',
      jobTitle: initialData.jobTitle || '',
      location: initialData.location || '',
      jobType: initialData.jobType || 'Full Time',
      workMode: initialData.workMode || 'Remote',
      salary: initialData.salary || '',
      appliedDate: initialData.appliedDate || '',
      jobUrl: initialData.jobUrl || '',
      source: initialData.source || '',
      status: initialData.status || 'Applied',
      recruiterName: initialData.recruiter?.name || '',
      recruiterEmail: initialData.recruiter?.email || '',
      followUpDate: initialData.followUpDate || '',
      notes: initialData.notes || '',
    }
  })
  const [errors, setErrors] = useState({})

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const validate = () => {
    const newErrors = {}
    if (!form.company.trim()) newErrors.company = 'Company name is required.'
    if (!form.jobTitle.trim()) newErrors.jobTitle = 'Job title is required.'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label">Company Name *</label>
          <input
            className={`form-control ${errors.company ? 'is-invalid' : ''}`}
            value={form.company}
            onChange={(e) => handleChange('company', e.target.value)}
            placeholder="e.g. Google"
          />
          {errors.company && <div className="invalid-feedback">{errors.company}</div>}
        </div>
        <div className="col-md-6">
          <label className="form-label">Job Title *</label>
          <input
            className={`form-control ${errors.jobTitle ? 'is-invalid' : ''}`}
            value={form.jobTitle}
            onChange={(e) => handleChange('jobTitle', e.target.value)}
            placeholder="e.g. Frontend Developer"
          />
          {errors.jobTitle && <div className="invalid-feedback">{errors.jobTitle}</div>}
        </div>

        <div className="col-md-6">
          <label className="form-label">Location</label>
          <input
            className="form-control"
            value={form.location}
            onChange={(e) => handleChange('location', e.target.value)}
            placeholder="e.g. Bangalore"
          />
        </div>
        <div className="col-md-3">
          <label className="form-label">Job Type</label>
          <select className="form-select" value={form.jobType} onChange={(e) => handleChange('jobType', e.target.value)}>
            <option>Full Time</option>
            <option>Part Time</option>
            <option>Contract</option>
            <option>Internship</option>
          </select>
        </div>
        <div className="col-md-3">
          <label className="form-label">Work Mode</label>
          <select className="form-select" value={form.workMode} onChange={(e) => handleChange('workMode', e.target.value)}>
            <option>Remote</option>
            <option>On-site</option>
            <option>Hybrid</option>
          </select>
        </div>

        <div className="col-md-4">
          <label className="form-label">Salary</label>
          <input
            className="form-control"
            value={form.salary}
            onChange={(e) => handleChange('salary', e.target.value)}
            placeholder="e.g. 8-12 LPA"
          />
        </div>
        <div className="col-md-4">
          <label className="form-label">Application Date</label>
          <input
            type="date"
            className="form-control"
            value={form.appliedDate}
            onChange={(e) => handleChange('appliedDate', e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <label className="form-label">Status</label>
          <select className="form-select" value={form.status} onChange={(e) => handleChange('status', e.target.value)}>
            {['Wishlist', 'Applied', 'Screening', 'Interview', 'Offer', 'Rejected', 'Withdrawn'].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="col-md-6">
          <label className="form-label">Job URL</label>
          <input
            className="form-control"
            value={form.jobUrl}
            onChange={(e) => handleChange('jobUrl', e.target.value)}
            placeholder="https://..."
          />
        </div>
        <div className="col-md-6">
          <label className="form-label">Application Source</label>
          <input
            className="form-control"
            value={form.source}
            onChange={(e) => handleChange('source', e.target.value)}
            placeholder="e.g. LinkedIn, Referral"
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Recruiter Name</label>
          <input
            className="form-control"
            value={form.recruiterName}
            onChange={(e) => handleChange('recruiterName', e.target.value)}
          />
        </div>
        <div className="col-md-6">
          <label className="form-label">Recruiter Email</label>
          <input
            type="email"
            className="form-control"
            value={form.recruiterEmail}
            onChange={(e) => handleChange('recruiterEmail', e.target.value)}
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Follow-up Date</label>
          <input
            type="date"
            className="form-control"
            value={form.followUpDate}
            onChange={(e) => handleChange('followUpDate', e.target.value)}
          />
        </div>

        <div className="col-12">
          <label className="form-label">Notes</label>
          <textarea
            className="form-control"
            rows="3"
            value={form.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
            placeholder="Any additional notes about this application..."
          ></textarea>
        </div>
      </div>

      <div className="d-flex justify-content-end gap-2 mt-4">
        <button type="button" className="btn btn-light" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-jh-primary" disabled={submitting}>
          {submitting ? 'Saving...' : 'Save Application'}
        </button>
      </div>
    </form>
  )
}

export default ApplicationForm
