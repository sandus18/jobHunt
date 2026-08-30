import React from 'react'
import useAuth from '../../hooks/useAuth'

const TopNavbar = ({ onToggleSidebar, onOpenOffcanvas }) => {
  const { currentUser } = useAuth()

  const initials = currentUser?.fullName
    ? currentUser.fullName
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : 'U'

  return (
    <nav className="navbar bg-white border-bottom px-3 py-2 sticky-top">
      <div className="d-flex align-items-center gap-2">
        <button
          className="btn btn-light d-none d-lg-inline-flex"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
        >
          <i className="bi bi-list fs-5"></i>
        </button>
        <button
          className="btn btn-light d-lg-none"
          onClick={onOpenOffcanvas}
          aria-label="Open menu"
        >
          <i className="bi bi-list fs-5"></i>
        </button>
        <span className="jh-brand fs-5 d-lg-none ms-1">
          Job<span className="jh-brand-mark" style={{ color: '#0f9b8e' }}>Hunt</span>
        </span>
      </div>

      <div className="d-flex align-items-center gap-3">
        
        <div
          className="rounded-circle d-flex align-items-center justify-content-center text-white fw-semibold"
          style={{ width: 38, height: 38, backgroundColor: '#14213d', fontSize: '0.85rem' }}
        >
          {initials}
        </div>
        <div className="d-none d-md-block">
          <div className="fw-semibold small">{currentUser?.fullName || 'User'}</div>
          <div className="text-muted" style={{ fontSize: '0.75rem' }}>
            {currentUser?.email}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default TopNavbar
