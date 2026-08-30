import React, { useState } from 'react'
import { Link, useNavigate, Navigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

const Register = () => {
  const { register, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirmPassword: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  const handleChange = (field, value) => setForm((p) => ({ ...p, [field]: value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!form.fullName.trim() || !form.email.trim() || !form.password) {
      setError('Please fill in all required fields.')
      return
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setSubmitting(true)
    try {
      await register(form.fullName, form.email, form.password)
      navigate('/login')
    } catch (err) {
      setError(err.message || 'Unable to register.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="row g-0 min-vh-100">
      <div className="col-lg-7 d-none d-lg-flex jh-auth-side align-items-center justify-content-center p-5">
        <div className="text-center" style={{ maxWidth: 420 }}>
          <i className="bi bi-rocket-takeoff-fill" style={{ fontSize: '3rem', color: '#0f9b8e' }}></i>
          <h3 className="fw-bold mt-3">Start your job search journey.</h3>
          <p className="text-white-50">
            Create a free account and get organized in minutes.
          </p>
        </div>
      </div>
      <div className="col-lg-5 d-flex align-items-center justify-content-center p-4">
        <div style={{ maxWidth: 400, width: '100%' }}>
          <Link to="/" className="jh-brand fs-3 d-inline-block mb-4">
            Job<span className="jh-brand-mark">Hunt</span>
          </Link>
          <h3 className="fw-bold mb-1">Create your account</h3>
          <p className="text-muted mb-4">Start tracking your job applications today.</p>

          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                className="form-control"
                required
                value={form.fullName}
                onChange={(e) => handleChange('fullName', e.target.value)}
               
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                required
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
               
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                required
                value={form.password}
                onChange={(e) => handleChange('password', e.target.value)}
              />
            </div>
            <div className="mb-4">
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                className="form-control"
                required
                value={form.confirmPassword}
                onChange={(e) => handleChange('confirmPassword', e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-jh-primary w-100 mb-3" disabled={submitting}>
              {submitting ? 'Creating account...' : 'Get Started'}
            </button>
            <p className="text-center text-muted small mb-0">
              Already have an account? <Link to="/login">Login</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Register
