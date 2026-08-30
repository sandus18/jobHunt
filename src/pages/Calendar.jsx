import React, { useEffect, useState, useMemo } from 'react'
import DashboardLayout from '../components/Layout/DashboardLayout'
import CalendarView from '../components/Calendar/CalendarView'
import Loader from '../components/Common/Loader'
import useAuth from '../hooks/useAuth'
import { getApplications } from '../services/applicationService'
import { getInterviews } from '../services/interviewService'
import { getFollowUps } from '../services/followUpService'

const Calendar = () => {
  const { currentUser } = useAuth()
  const [applications, setApplications] = useState([])
  const [interviews, setInterviews] = useState([])
  const [followUps, setFollowUps] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      setError('')
      try {
        const [apps, ints, fus] = await Promise.all([
          getApplications(currentUser.id),
          getInterviews(currentUser.id),
          getFollowUps(currentUser.id),
        ])
        setApplications(apps)
        setInterviews(ints)
        setFollowUps(fus)
      } catch (err) {
        setError('Unable to load calendar data.')
      } finally {
        setLoading(false)
      }
    }
    if (currentUser) fetchData()
  }, [currentUser])

  const events = useMemo(() => {
    const interviewEvents = interviews
      .filter((i) => i.date)
      .map((i) => ({ date: i.date, type: 'Interview', title: `${i.company}`, subtitle: `${i.type} • ${i.time}` }))

    const followUpEvents = followUps
      .filter((f) => f.followUpDate)
      .map((f) => ({ date: f.followUpDate, type: 'Follow-up', title: `${f.company}`, subtitle: `Follow-up • ${f.type}` }))

    const appliedEvents = applications
      .filter((a) => a.appliedDate)
      .map((a) => ({ date: a.appliedDate, type: 'Application', title: `${a.company}`, subtitle: `Applied • ${a.jobTitle}` }))

    return [...interviewEvents, ...followUpEvents, ...appliedEvents]
  }, [applications, interviews, followUps])

  return (
    <DashboardLayout>
      <div className="mb-4">
        <h3 className="fw-bold mb-1">Calendar</h3>
        <p className="text-muted mb-0">Interviews, follow-ups, and application dates in one view.</p>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="d-flex gap-3 mb-3 flex-wrap small">
        <span><span className="badge bg-warning-subtle text-warning-emphasis me-1">&nbsp;</span>Interview</span>
        <span><span className="badge bg-info-subtle text-info-emphasis me-1">&nbsp;</span>Follow-up</span>
        <span><span className="badge bg-primary-subtle text-primary-emphasis me-1">&nbsp;</span>Application</span>
      </div>

      {loading ? <Loader fullPage label="Loading calendar..." /> : <CalendarView events={events} />}
    </DashboardLayout>
  )
}

export default Calendar
