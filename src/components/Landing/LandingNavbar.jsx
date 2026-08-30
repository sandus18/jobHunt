import React from 'react'
import { Link } from 'react-router-dom'

const LandingNavbar = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom py-3 sticky-top">
      <div className="container">
        <Link to="/" className="jh-brand fs-4 text-dark">
          Job<span className="jh-brand-mark">Hunt</span>
        </Link>
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#landingNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="landingNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-4 mt-3 mt-lg-0">
            <li className="nav-item">
              <a className="nav-link text-dark" href="#home">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-dark" href="#features">Features</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-dark" href="#how-it-works">How It Works</a>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-dark" to="/login">Login</Link>
            </li>
            <li className="nav-item mt-2 mt-lg-0">
              <Link className="btn btn-jh-primary px-3" to="/register">Get Started</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default LandingNavbar
