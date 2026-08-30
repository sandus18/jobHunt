import React from 'react'
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center text-center vh-100 px-3">
      <i className="bi bi-signpost-split" style={{ fontSize: '3rem', color: '#0f9b8e' }}></i>
      <h1 className="fw-bold mt-3 mb-2">404</h1>
      <p className="text-muted mb-4">The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn btn-jh-primary">Back to Home</Link>
    </div>
  )
}

export default NotFound
