import React from 'react'
import { Link } from 'react-router-dom'

const StatCard = ({ label, value, icon, color, link }) => {
  return (
    <div className="col-6 col-md-4 col-xl-2">
      <div className="jh-card card h-100 p-3 shadow-sm">
        <div className="jh-stat-icon mb-2" style={{ backgroundColor: `${color}1a`, color }}>
          <i className={`bi ${icon}`}></i>
        </div>
        <div className="text-muted small">{label}</div>
        <div className="fs-3 fw-bold">{value}</div>
        {link && (
          <Link to={link} className="small text-decoration-none mt-1" style={{ color: '#0f9b8e' }}>
            View Details →
          </Link>
        )}
      </div>
    </div>
  )
}

export default StatCard
