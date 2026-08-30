import React from 'react'

const FeatureCard = ({ icon, title, description }) => {
  return (
    <div className="col-md-6 col-lg-4">
      <div className="jh-card card h-100 p-4 shadow-sm">
        <div
          className="jh-stat-icon mb-3"
          style={{ backgroundColor: 'rgba(15,155,142,0.1)', color: '#0f9b8e' }}
        >
          <i className={`bi ${icon}`}></i>
        </div>
        <h5 className="fw-semibold mb-2">{title}</h5>
        <p className="text-muted mb-0">{description}</p>
      </div>
    </div>
  )
}

export default FeatureCard
