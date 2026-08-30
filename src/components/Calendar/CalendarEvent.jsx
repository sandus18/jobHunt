import React from 'react'

const typeStyles = {
  Interview: 'bg-warning-subtle text-warning-emphasis',
  'Follow-up': 'bg-info-subtle text-info-emphasis',
  Application: 'bg-primary-subtle text-primary-emphasis',
}

const CalendarEvent = ({ event }) => {
  return (
    <div className={`px-2 py-1 rounded-2 small mb-1 ${typeStyles[event.type] || 'bg-light'}`}>
      <div className="fw-semibold text-truncate">{event.title}</div>
      <div className="text-truncate" style={{ fontSize: '0.7rem' }}>{event.subtitle}</div>
    </div>
  )
}

export default CalendarEvent
