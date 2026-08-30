import React, { useEffect, useState } from 'react'
import DashboardLayout from '../components/Layout/DashboardLayout'
import StatCard from '../components/Dashboard/StatCard'
import RecentApplications from '../components/Dashboard/RecentApplications'
import UpcomingInterviews from '../components/Dashboard/UpcomingInterviews'
import FollowUpCard from '../components/Dashboard/FollowUpCard'
import ApplicationStatusChart from '../components/Dashboard/ApplicationStatusChart'
import Loader from '../components/Common/Loader'
import useAuth from '../hooks/useAuth'
import { getApplications } from '../services/applicationService'
import { getInterviews } from '../services/interviewService'
import { getFollowUps } from '../services/followUpService'

const Dashboard = () => {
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
        setError('Unable to load dashboard data. Make sure the JSON Server backend is running.')
      } finally {
        setLoading(false)
      }
    }
    if (currentUser) fetchData()
  }, [currentUser])

  const stats = {
    total: applications.length,
    applied: applications.filter((a) => a.status === 'Applied').length,
    interviews: applications.filter((a) => a.status === 'Interview').length,
    offers: applications.filter((a) => a.status === 'Offer').length,
    rejected: applications.filter((a) => a.status === 'Rejected').length,
    followUps: followUps.filter((f) => f.status === 'Pending').length,
  }

  return (
    <DashboardLayout>
      <div className="mb-4">
        <h3 className="fw-bold mb-1">Welcome back, {currentUser?.fullName?.split(' ')[0] || 'there'} 👋</h3>
        <p className="text-muted mb-0">Here's an overview of your job search progress.</p>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <Loader fullPage label="Loading your dashboard..." />
      ) : (
        <>
          <div className="row g-3 mb-4">
            <StatCard label="Total Applications" value={stats.total} icon="bi-briefcase" color="#14213d" link="/applications" />
            <StatCard label="Applied" value={stats.applied} icon="bi-send" color="#3b82f6" link="/applications" />
            <StatCard label="Interviews" value={stats.interviews} icon="bi-camera-video" color="#f59e0b" link="/applications" />
            <StatCard label="Offers" value={stats.offers} icon="bi-trophy" color="#22c55e" link="/applications" />
            <StatCard label="Rejected" value={stats.rejected} icon="bi-x-circle" color="#ef4444" link="/applications" />
            <StatCard label="Follow-ups" value={stats.followUps} icon="bi-bell" color="#0f9b8e" link="/follow-ups" />
          </div>

          <div className="row g-3 mb-3">
            <div className="col-lg-8">
              <RecentApplications applications={applications} />
            </div>
            <div className="col-lg-4">
              <ApplicationStatusChart applications={applications} />
            </div>
          </div>

          <div className="row g-3">
            <div className="col-lg-6">
              <UpcomingInterviews interviews={interviews} />
            </div>
            <div className="col-lg-6">
              <FollowUpCard followUps={followUps} />
            </div>
          </div>
        </>
      )}
    </DashboardLayout>
  )
}

export default Dashboard
