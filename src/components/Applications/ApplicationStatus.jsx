import React from 'react'

const statusStyles = {
  Wishlist: 'bg-secondary-subtle text-secondary-emphasis',
  Applied: 'bg-primary-subtle text-primary-emphasis',
  Screening: 'bg-info-subtle text-info-emphasis',
  Interview: 'bg-warning-subtle text-warning-emphasis',
  Offer: 'bg-success-subtle text-success-emphasis',
  Rejected: 'bg-danger-subtle text-danger-emphasis',
  Withdrawn: 'bg-dark-subtle text-dark-emphasis',
}

const ApplicationStatus = ({ status, large = false }) => {
  const classes = statusStyles[status] || 'bg-light text-dark'
  return (
    <span className={`badge ${classes} ${large ? 'fs-6 px-3 py-2' : ''} fw-medium rounded-pill`}>
      {status}
    </span>
  )
}

export default ApplicationStatus
