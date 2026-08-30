import React from 'react'

const Loader = ({ label = 'Loading...', fullPage = false }) => {
  return (
    <div
      className={`d-flex flex-column align-items-center justify-content-center gap-2 text-muted ${
        fullPage ? 'py-5 my-5' : 'py-4'
      }`}
    >
      <div className="spinner-border text-jh-teal" style={{ color: '#0f9b8e' }} role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <small>{label}</small>
    </div>
  )
}

export default Loader
