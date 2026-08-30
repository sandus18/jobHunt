import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../components/Layout/DashboardLayout'
import useAuth from '../hooks/useAuth'

const Settings = () => {
  const { logout, currentUser } = useAuth()
  const navigate = useNavigate()
 

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <DashboardLayout>
      <div className="mb-4">
        <h3 className="fw-bold mb-1">Settings</h3>
        <p className="text-muted mb-0">Manage your account and application preferences.</p>
      </div>

      <div className="row g-3">
        <div className="col-lg-6">
          <div className="jh-card card p-4 shadow-sm mb-3">
            <h6 className="fw-semibold mb-3">Account Settings</h6>
            <div className="mb-2">
              <div className="text-muted small">Email</div>
              <div>{currentUser?.email}</div>
            </div>
            <div className="mb-3">
              <div className="text-muted small">Full Name</div>
              <div>{currentUser?.fullName}</div>
            </div>
            <button className="btn btn-outline-danger" onClick={handleLogout}>
              <i className="bi bi-box-arrow-right me-1"></i> Logout
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default Settings
