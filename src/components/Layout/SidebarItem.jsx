import React from 'react'
import { NavLink } from 'react-router-dom'

const SidebarItem = ({ to, icon, label, collapsed, onClick }) => {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `nav-link d-flex align-items-center gap-3 px-3 py-2 ${isActive ? 'active' : ''}`
      }
      title={collapsed ? label : ''}
    >
      <i className={`bi ${icon} fs-5`}></i>
      {!collapsed && <span>{label}</span>}
    </NavLink>
  )
}

export default SidebarItem
