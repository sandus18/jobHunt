import React, { useState, useMemo } from 'react'
import CalendarEvent from './CalendarEvent'

const monthNames = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

const CalendarView = ({ events = [] }) => {
  const [current, setCurrent] = useState(new Date())

  const year = current.getFullYear()
  const month = current.getMonth()

  // Group events by date
  const eventsByDate = useMemo(() => {
    const map = {}

    events.forEach((event) => {
      if (!event.date) return

      if (!map[event.date]) {
        map[event.date] = []
      }

      map[event.date].push(event)
    })

    return map
  }, [events])

  // Get first day of month
  const firstDay = new Date(year, month, 1)

  // Get weekday of first day
  const startWeekday = firstDay.getDay()

  // Get number of days in month
  const daysInMonth = new Date(
    year,
    month + 1,
    0
  ).getDate()

  // Create calendar cells
  const cells = []

  // Empty cells before month starts
  for (let i = 0; i < startWeekday; i++) {
    cells.push(null)
  }

  // Add days
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(d)
  }

  // Complete the last week
  while (cells.length % 7 !== 0) {
    cells.push(null)
  }

  // Format date as YYYY-MM-DD
  const formatDate = (day) => {
    const mm = String(month + 1).padStart(2, '0')
    const dd = String(day).padStart(2, '0')

    return `${year}-${mm}-${dd}`
  }

  // Previous month
  const goPrev = () => {
    setCurrent(new Date(year, month - 1, 1))
  }

  // Next month
  const goNext = () => {
    setCurrent(new Date(year, month + 1, 1))
  }

  // Today
  const today = new Date()

  const todayString = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, '0')}-${String(
    today.getDate()
  ).padStart(2, '0')}`

  return (
    <div className="jh-card card p-3 shadow-sm">

      {/* ================= HEADER ================= */}

      <div className="d-flex justify-content-between align-items-center mb-3">

        {/* Previous */}
        <button
          className="btn btn-light btn-sm"
          onClick={goPrev}
        >
          <i className="bi bi-chevron-left"></i>
        </button>

        {/* Month */}
        <h6 className="fw-semibold mb-0">
          {monthNames[month]} {year}
        </h6>

        {/* Next */}
        <button
          className="btn btn-light btn-sm"
          onClick={goNext}
        >
          <i className="bi bi-chevron-right"></i>
        </button>

      </div>

      {/* ================= WEEKDAYS ================= */}

      <div className="row g-1 text-center text-muted small mb-1">

        {[
          'Sun',
          'Mon',
          'Tue',
          'Wed',
          'Thu',
          'Fri',
          'Sat',
        ].map((day) => (
          <div
            className="col calendar-col"
            key={day}
          >
            {day}
          </div>
        ))}

      </div>

      {/* ================= CALENDAR DAYS ================= */}

      <div className="row g-1">

        {cells.map((day, idx) => {

          const dateStr = day
            ? formatDate(day)
            : null

          const dayEvents = dateStr
            ? eventsByDate[dateStr] || []
            : []

          const isToday =
            dateStr === todayString

          return (
            <div
              className="col calendar-col"
              key={idx}
              style={{
                minHeight: '100px',
              }}
            >

              {day ? (

                <div
                  className={`border rounded-2 p-2 h-100 ${
                    isToday ? 'border-2' : ''
                  }`}
                  style={
                    isToday
                      ? {
                          borderColor: '#0f9b8e',
                        }
                      : {}
                  }
                >

                  {/* Date */}
                  <div className="small fw-semibold mb-2">
                    {day}
                  </div>

                  {/* Events */}
                  {dayEvents
                    .slice(0, 2)
                    .map((event, i) => (
                      <CalendarEvent
                        key={event.id || i}
                        event={event}
                      />
                    ))}

                  {/* More events */}
                  {dayEvents.length > 2 && (
                    <div className="small text-muted mt-1">
                      +{dayEvents.length - 2} more
                    </div>
                  )}

                </div>

              ) : (

                // Empty calendar cell
                <div
                  className="h-100"
                  style={{
                    minHeight: '100px',
                  }}
                />

              )}

            </div>
          )
        })}

      </div>

    </div>
  )
}

export default CalendarView