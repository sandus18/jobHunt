import React, { useEffect, useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../components/Layout/DashboardLayout'
import ApplicationCard from '../components/Applications/ApplicationCard'
import ApplicationSearch from '../components/Applications/ApplicationSearch'
import ApplicationFilters from '../components/Applications/ApplicationFilters'
import EmptyState from '../components/Common/EmptyState'
import Loader from '../components/Common/Loader'
import useAuth from '../hooks/useAuth'
import { getApplications } from '../services/applicationService'

const emptyFilters = { status: '', jobType: '', workMode: '', date: '' }

const Applications = () => {
  const { currentUser } = useAuth()
  const navigate = useNavigate()
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState(emptyFilters)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      setError('')
      try {
        const data = await getApplications(currentUser.id)
        setApplications(data)
      } catch (err) {
        setError('Unable to load applications.')
      } finally {
        setLoading(false)
      }
    }
    if (currentUser) fetchData()
  }, [currentUser])

  const filtered = useMemo(() => {
    return applications.filter((app) => {
      const searchLower = search.toLowerCase()
      const matchesSearch =
        !search ||
        app.company.toLowerCase().includes(searchLower) ||
        app.jobTitle.toLowerCase().includes(searchLower) ||
        (app.location || '').toLowerCase().includes(searchLower)

      const matchesStatus = !filters.status || app.status === filters.status
      const matchesJobType = !filters.jobType || app.jobType === filters.jobType
      const matchesWorkMode = !filters.workMode || app.workMode === filters.workMode
      const matchesDate = !filters.date || app.appliedDate === filters.date

      return matchesSearch && matchesStatus && matchesJobType && matchesWorkMode && matchesDate
    })
  }, [applications, search, filters])

  return (
    <DashboardLayout>
      <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-4">
        <div>
          <h3 className="fw-bold mb-1">Applications</h3>
          <p className="text-muted mb-0">Track and manage all your job applications.</p>
        </div>
        <button className="btn btn-jh-primary" onClick={() => navigate('/applications/add')}>
          <i className="bi bi-plus-lg me-1"></i> Add Application
        </button>
      </div>

      <div className="jh-card card p-3 shadow-sm mb-4">
        <div className="row g-2 mb-2">
          <div className="col-12">
            <ApplicationSearch value={search} onChange={setSearch} />
          </div>
        </div>
        <ApplicationFilters filters={filters} onChange={setFilters} onReset={() => setFilters(emptyFilters)} />
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <Loader fullPage label="Loading applications..." />
      ) : filtered.length === 0 ? (
        applications.length === 0 ? (
          <EmptyState
            icon="bi-briefcase"
            title="No applications yet."
            description="Start tracking your job search by adding your first application."
            actionLabel="Add Your First Application"
            onAction={() => navigate('/applications/add')}
          />
        ) : (
          <EmptyState
            icon="bi-search"
            title="No applications found."
            description="Try changing your search or filters."
          />
        )
      ) : (
        <div className="row g-3">
          {filtered.map((app) => (
            <ApplicationCard key={app.id} application={app} />
          ))}
        </div>
      )}
    </DashboardLayout>
  )
}

export default Applications
