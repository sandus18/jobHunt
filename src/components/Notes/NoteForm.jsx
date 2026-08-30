import React, { useState } from 'react'

const NoteForm = ({ initialData, applications, onSubmit, onCancel }) => {
  const [form, setForm] = useState({
    title: initialData?.title || '',
    content: initialData?.content || '',
    relatedApplicationId: initialData?.relatedApplicationId || '',
  })
  const [error, setError] = useState('')

  const handleChange = (field, value) => setForm((p) => ({ ...p, [field]: value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim() || !form.content.trim()) {
      setError('Title and content are required.')
      return
    }
    onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="mb-3">
        <label className="form-label">Title</label>
        <input
          className="form-control"
          value={form.title}
          onChange={(e) => handleChange('title', e.target.value)}
          placeholder="e.g. Interview Prep Notes"
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Content</label>
        <textarea
          className="form-control"
          rows="4"
          value={form.content}
          onChange={(e) => handleChange('content', e.target.value)}
        ></textarea>
      </div>
      <div className="mb-3">
        <label className="form-label">Related Application (optional)</label>
        <select
          className="form-select"
          value={form.relatedApplicationId}
          onChange={(e) => handleChange('relatedApplicationId', e.target.value)}
        >
          <option value="">None</option>
          {applications.map((a) => (
            <option key={a.id} value={a.id}>{a.company} — {a.jobTitle}</option>
          ))}
        </select>
      </div>
      <div className="d-flex justify-content-end gap-2">
        <button type="button" className="btn btn-light" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn btn-jh-primary">Save Note</button>
      </div>
    </form>
  )
}

export default NoteForm
