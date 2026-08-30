import React from 'react'
import { Link } from 'react-router-dom'

const HeroSection = () => {
  return (
    <section id="home" className="jh-hero py-5">
      <div className="container py-5">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            
            <h1 className="display-5 fw-bold mb-3" style={{ color: '#14213d' }}>
              Take Control of Your Job Search
            </h1>
            <p className="lead text-muted mb-4">
              Track applications, manage interviews, organize follow-ups, and keep your entire job search in one place.
            </p>
            <div className="d-flex gap-3 flex-wrap">
              <Link to="/register" className="btn btn-jh-primary btn-lg px-4">
                Get Started
              </Link>
              <Link to="/login" className="btn btn-jh-outline btn-lg px-4">
                Login
              </Link>
            </div>
           
          </div>
          <div className="col-lg-6">
            <div className="jh-hero-mock p-4 shadow-lg">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="text-white fw-semibold">Dashboard Overview</span>
                <i className="bi bi-three-dots text-white-50"></i>
              </div>
              <div className="row g-2 mb-3">
                {[
                  { label: 'Applications', value: '24', color: '#0f9b8e' },
                  { label: 'Interviews', value: '5', color: '#f4a340' },
                  { label: 'Offers', value: '2', color: '#4ade80' },
                ].map((s) => (
                  <div className="col-4" key={s.label}>
                    <div className="rounded-3 p-3 text-center" style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}>
                      <div className="fw-bold fs-4" style={{ color: s.color }}>{s.value}</div>
                      <div className="text-white-50 small">{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded-3 p-3" style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}>
                <div className="d-flex justify-content-between text-white-50 small mb-2">
                  <span>Google — Frontend Developer</span>
                  <span className="badge bg-warning text-dark">Interview</span>
                </div>
                <div className="d-flex justify-content-between text-white-50 small">
                  <span>Microsoft — Software Engineer</span>
                  <span className="badge bg-info text-dark">Applied</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
