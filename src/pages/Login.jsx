import React, { useState } from 'react'
import { Link, useNavigate, Navigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

const Login = () => {
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await login(form.email, form.password)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message || 'Unable to log in.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="row g-0 min-vh-100">
      <div className="col-lg-5 d-flex align-items-center justify-content-center p-4">
        <div style={{ maxWidth: 400, width: '100%' }}>
          <Link to="/" className="jh-brand fs-3 d-inline-block mb-4">
            Job<span className="jh-brand-mark">Hunt</span>
          </Link>
          <h3 className="fw-bold mb-1">Welcome back</h3>
          <p className="text-muted mb-4">Log in to continue tracking your job search.</p>

          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
               
              />
            </div>
            <div className="mb-4">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>
            <button type="submit" className="btn btn-jh-primary w-100 mb-3" disabled={submitting}>
              {submitting ? 'Logging in...' : 'Login'}
            </button>
            <p className="text-center text-muted small mb-0">
              Don't have an account? <Link to="/register">Register</Link>
            </p>
          </form>
        </div>
      </div>
      <div className="col-lg-7 d-none d-lg-flex jh-auth-side align-items-center justify-content-center p-5">
        <div className="text-center" style={{ maxWidth: 420 }}>
          <i className="bi bi-briefcase-fill" style={{ fontSize: '3rem', color: '#0f9b8e' }}></i>
          <h3 className="fw-bold mt-3">Your job search, organized.</h3>
          <p className="text-white-50">
            Track every application, interview, and follow-up in one clean dashboard.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
