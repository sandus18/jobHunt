import React, { useState } from 'react'
import DashboardLayout from '../components/Layout/DashboardLayout'
import useAuth from '../hooks/useAuth'
import { updateUser } from '../services/authService'

const Profile = () => {
  const { currentUser, updateCurrentUser } = useAuth()
  const [form, setForm] = useState({
    fullName: currentUser?.fullName || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
    location: currentUser?.location || '',
    skills: (currentUser?.skills || []).join(', '),
    preferredRoles: (currentUser?.preferredRoles || []).join(', '),
    preferredLocations: (currentUser?.preferredLocations || []).join(', '),
    experience: currentUser?.experience || '',
    education: currentUser?.education || '',
  })
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (field, value) => setForm((p) => ({ ...p, [field]: value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setSuccess(false)
    setError('')
    try {
      const updates = {
        fullName: form.fullName,
        phone: form.phone,
        location: form.location,
        skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean),
        preferredRoles: form.preferredRoles.split(',').map((s) => s.trim()).filter(Boolean),
        preferredLocations: form.preferredLocations.split(',').map((s) => s.trim()).filter(Boolean),
        experience: form.experience,
        education: form.education,
      }
      await updateUser(currentUser.id, updates)
      updateCurrentUser(updates)
      setSuccess(true)
    } catch (err) {
      setError('Unable to update profile. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <DashboardLayout>
      <div className="mb-4">
        <h3 className="fw-bold mb-1">Profile</h3>
        <p className="text-muted mb-0">Manage your personal and job search preferences.</p>
      </div>

      {success && <div className="alert alert-success">Profile updated successfully.</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="jh-card card p-4 shadow-sm" style={{ maxWidth: 720 }}>
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Name</label>
              <input className="form-control" value={form.fullName} onChange={(e) => handleChange('fullName', e.target.value)} />
            </div>
            <div className="col-md-6">
              <label className="form-label">Email</label>
              <input className="form-control" value={form.email} disabled />
            </div>
            <div className="col-md-6">
              <label className="form-label">Phone</label>
              <input className="form-control" value={form.phone} onChange={(e) => handleChange('phone', e.target.value)} />
            </div>
            <div className="col-md-6">
              <label className="form-label">Location</label>
              <input className="form-control" value={form.location} onChange={(e) => handleChange('location', e.target.value)} />
            </div>
            <div className="col-12">
              <label className="form-label">Skills (comma-separated)</label>
              <input className="form-control" value={form.skills} onChange={(e) => handleChange('skills', e.target.value)} />
            </div>
            <div className="col-md-6">
              <label className="form-label">Preferred Roles (comma-separated)</label>
              <input className="form-control" value={form.preferredRoles} onChange={(e) => handleChange('preferredRoles', e.target.value)} />
            </div>
            <div className="col-md-6">
              <label className="form-label">Preferred Locations (comma-separated)</label>
              <input className="form-control" value={form.preferredLocations} onChange={(e) => handleChange('preferredLocations', e.target.value)} />
            </div>
            <div className="col-md-6">
              <label className="form-label">Experience</label>
              <input className="form-control" value={form.experience} onChange={(e) => handleChange('experience', e.target.value)} placeholder="e.g. 2 years" />
            </div>
            <div className="col-md-6">
              <label className="form-label">Education</label>
              <input className="form-control" value={form.education} onChange={(e) => handleChange('education', e.target.value)} />
            </div>
          </div>
          <div className="d-flex justify-content-end mt-4">
            <button type="submit" className="btn btn-jh-primary" disabled={saving}>
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}

export default Profile
