import React, { useEffect, useState, useMemo } from 'react'
import DashboardLayout from '../components/Layout/DashboardLayout'
import FollowUpCard from '../components/FollowUps/FollowUpCard'
import FollowUpForm from '../components/FollowUps/FollowUpForm'
import Modal from '../components/Common/Modal'
import EmptyState from '../components/Common/EmptyState'
import Loader from '../components/Common/Loader'
import useAuth from '../hooks/useAuth'
import { getApplications } from '../services/applicationService'
import {
  getFollowUps,
  createFollowUp,
  updateFollowUp,
  deleteFollowUp,
} from '../services/followUpService'

const tabs = ['All', 'Pending', 'Completed', 'Overdue']

const FollowUps = () => {
  const { currentUser } = useAuth()
  const [followUps, setFollowUps] = useState([])
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState('All')
  const [showFormModal, setShowFormModal] = useState(false)
  const [editingFollowUp, setEditingFollowUp] = useState(null)
  const [deleteId, setDeleteId] = useState(null)

  const fetchData = async () => {
    setLoading(true)
    setError('')
    try {
      const [fus, apps] = await Promise.all([
        getFollowUps(currentUser.id),
        getApplications(currentUser.id),
      ])
      setFollowUps(fus)
      setApplications(apps)
    } catch (err) {
      setError('Unable to load follow-ups.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (currentUser) fetchData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser])

  const filtered = useMemo(() => {
    if (activeTab === 'All') return followUps
    return followUps.filter((f) => f.status === activeTab)
  }, [followUps, activeTab])

  const handleComplete = async (id) => {
    try {
      await updateFollowUp(id, { status: 'Completed' })
      setFollowUps((prev) => prev.map((f) => (f.id === id ? { ...f, status: 'Completed' } : f)))
    } catch (err) {
      setError('Unable to update follow-up.')
    }
  }

  const handleEdit = (followUp) => {
    setEditingFollowUp(followUp)
    setShowFormModal(true)
  }

  const handleAdd = () => {
    setEditingFollowUp(null)
    setShowFormModal(true)
  }

  const handleFormSubmit = async (form) => {
    try {
      if (editingFollowUp) {
        await updateFollowUp(editingFollowUp.id, form)
      } else {
        await createFollowUp({ id: `fu${Date.now()}`, userId: currentUser.id, ...form })
      }
      setShowFormModal(false)
      fetchData()
    } catch (err) {
      setError('Unable to save follow-up.')
    }
  }

  const handleDelete = async () => {
    try {
      await deleteFollowUp(deleteId)
      setFollowUps((prev) => prev.filter((f) => f.id !== deleteId))
    } catch (err) {
      setError('Unable to delete follow-up.')
    } finally {
      setDeleteId(null)
    }
  }

  return (
    <DashboardLayout>
      <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-4">
        <div>
          <h3 className="fw-bold mb-1">Follow-ups</h3>
          <p className="text-muted mb-0">Stay on top of pending, completed, and overdue follow-ups.</p>
        </div>
        <button className="btn btn-jh-primary" onClick={handleAdd}>
          <i className="bi bi-plus-lg me-1"></i> Add Follow-up
        </button>
      </div>

      <ul className="nav nav-pills mb-4 gap-2">
        {tabs.map((tab) => (
          <li className="nav-item" key={tab}>
            <button
              className={`nav-link ${activeTab === tab ? 'active btn-jh-primary text-white' : 'btn-light text-dark'}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          </li>
        ))}
      </ul>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <Loader fullPage label="Loading follow-ups..." />
      ) : filtered.length === 0 ? (
        <EmptyState icon="bi-bell" title="No pending follow-ups." description="You're all caught up!" />
      ) : (
        <div className="row g-3">
          {filtered.map((f) => (
            <FollowUpCard
              key={f.id}
              followUp={f}
              onComplete={handleComplete}
              onEdit={handleEdit}
              onDelete={setDeleteId}
            />
          ))}
        </div>
      )}

      <Modal
        show={showFormModal}
        title={editingFollowUp ? 'Edit Follow-up' : 'Add Follow-up'}
        onClose={() => setShowFormModal(false)}
        hideFooter
      >
        <FollowUpForm
          initialData={editingFollowUp}
          applications={applications}
          onSubmit={handleFormSubmit}
          onCancel={() => setShowFormModal(false)}
        />
      </Modal>

      <Modal
        show={!!deleteId}
        title="Delete Follow-up"
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        confirmText="Delete"
      >
        Are you sure you want to delete this follow-up? This action cannot be undone.
      </Modal>
    </DashboardLayout>
  )
}

export default FollowUps
