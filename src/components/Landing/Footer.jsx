import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-white border-top py-5">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-4">
            <span className="jh-brand fs-4">
              Job<span className="jh-brand-mark">Hunt</span>
            </span>
            <p className="text-muted mt-2">Your complete job search companion.</p>
          </div>
          <div className="col-6 col-md-4">
            <h6 className="fw-semibold mb-3">Product</h6>
            <ul className="list-unstyled text-muted">
              <li className="mb-2"><a href="#home" className="text-muted">About</a></li>
              <li className="mb-2"><a href="#features" className="text-muted">Features</a></li>
              <li className="mb-2"><a href="#home" className="text-muted">Contact</a></li>
            </ul>
          </div>
          <div className="col-6 col-md-4">
            <h6 className="fw-semibold mb-3">Account</h6>
            <ul className="list-unstyled text-muted">
              <li className="mb-2"><Link to="/login" className="text-muted">Login</Link></li>
              <li className="mb-2"><Link to="/register" className="text-muted">Register</Link></li>
            </ul>
          </div>
        </div>
        <hr />
        <p className="text-muted small mb-0">© 2026 JobHunt. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
