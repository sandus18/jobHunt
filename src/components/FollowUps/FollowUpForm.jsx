import React, { useState } from 'react'

const FollowUpForm = ({ initialData, applications, onSubmit, onCancel }) => {
  const [form, setForm] = useState({
    applicationId: initialData?.applicationId || '',
    followUpDate: initialData?.followUpDate || '',
    type: initialData?.type || 'Email',
    notes: initialData?.notes || '',
    status: initialData?.status || 'Pending',
  })

  const handleChange = (field, value) => setForm((p) => ({ ...p, [field]: value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const app = applications.find((a) => a.id === form.applicationId)
    onSubmit({
      ...form,
      company: app?.company || initialData?.company || '',
      jobTitle: app?.jobTitle || initialData?.jobTitle || '',
    })
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label">Related Application</label>
        <select
          className="form-select"
          value={form.applicationId}
          onChange={(e) => handleChange('applicationId', e.target.value)}
          required
        >
          <option value="">Select an application</option>
          {applications.map((a) => (
            <option key={a.id} value={a.id}>{a.company} — {a.jobTitle}</option>
          ))}
        </select>
      </div>
      <div className="row g-3 mb-3">
        <div className="col-6">
          <label className="form-label">Follow-up Date</label>
          <input
            type="date"
            className="form-control"
            value={form.followUpDate}
            onChange={(e) => handleChange('followUpDate', e.target.value)}
            required
          />
        </div>
        <div className="col-6">
          <label className="form-label">Follow-up Type</label>
          <select className="form-select" value={form.type} onChange={(e) => handleChange('type', e.target.value)}>
            <option>Email</option>
            <option>Call</option>
            <option>LinkedIn Message</option>
            <option>In Person</option>
          </select>
        </div>
      </div>
      <div className="mb-3">
        <label className="form-label">Notes</label>
        <textarea
          className="form-control"
          rows="3"
          value={form.notes}
          onChange={(e) => handleChange('notes', e.target.value)}
        ></textarea>
      </div>
      <div className="d-flex justify-content-end gap-2">
        <button type="button" className="btn btn-light" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn btn-jh-primary">Save Follow-up</button>
      </div>
    </form>
  )
}

export default FollowUpForm
