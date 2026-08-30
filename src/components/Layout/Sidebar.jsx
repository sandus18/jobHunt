import React from 'react'
import SidebarItem from './SidebarItem'
import useAuth from '../../hooks/useAuth'
import { useNavigate } from 'react-router-dom'

const navItems = [
  { to: '/dashboard', icon: 'bi-speedometer2', label: 'Dashboard' },
  { to: '/applications', icon: 'bi-briefcase', label: 'Applications' },
  { to: '/calendar', icon: 'bi-calendar3', label: 'Calendar' },
  { to: '/follow-ups', icon: 'bi-bell', label: 'Follow-ups' },
  { to: '/notes', icon: 'bi-journal-text', label: 'Notes' },
  { to: '/profile', icon: 'bi-person-circle', label: 'Profile' },
  { to: '/settings', icon: 'bi-gear', label: 'Settings' },
]

const Sidebar = ({ collapsed, onNavigate, isOffcanvas = false }) => {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div
      className={`jh-sidebar d-flex flex-column py-3 ${
        isOffcanvas ? '' : collapsed ? 'jh-sidebar-collapsed' : 'jh-sidebar-expanded'
      }`}
    >
      <div className="d-flex align-items-center gap-2 px-3 mb-4">
        <i className="bi bi-briefcase-fill text-white fs-4"></i>
        {!collapsed && (
          <span className="jh-brand fs-5 text-white">
            Job<span className="jh-brand-mark">Hunt</span>
          </span>
        )}
      </div>

      <nav className="flex-grow-1 px-2">
        {navItems.map((item) => (
          <SidebarItem key={item.to} {...item} collapsed={collapsed && !isOffcanvas} onClick={onNavigate} />
        ))}
      </nav>

      <div className="px-2 mt-3">
        <button
          onClick={handleLogout}
          className="nav-link d-flex align-items-center gap-3 px-3 py-2 w-100 border-0 bg-transparent text-start"
        >
          <i className="bi bi-box-arrow-right fs-5"></i>
          {!(collapsed && !isOffcanvas) && <span>Logout</span>}
        </button>
      </div>
    </div>
  )
}

export default Sidebar
