import React, { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import DashboardLayout from '../components/Layout/DashboardLayout'
import ApplicationStatus from '../components/Applications/ApplicationStatus'
import ApplicationTimeline from '../components/Applications/ApplicationTimeline'
import Modal from '../components/Common/Modal'
import Loader from '../components/Common/Loader'
import { getApplication, deleteApplication } from '../services/applicationService'

const ApplicationDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [application, setApplication] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      setError('')
      try {
        const data = await getApplication(id)
        setApplication(data)
      } catch (err) {
        setError('Unable to load this application.')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [id])

  const handleDelete = async () => {
    setDeleting(true)
    try {
      await deleteApplication(id)
      navigate('/applications')
    } catch (err) {
      setError('Unable to delete this application.')
      setShowDeleteModal(false)
    } finally {
      setDeleting(false)
    }
  }

  if (loading) {
    return (
      <DashboardLayout>
        <Loader fullPage label="Loading application details..." />
      </DashboardLayout>
    )
  }

  if (error || !application) {
    return (
      <DashboardLayout>
        <div className="alert alert-danger">{error || 'Application not found.'}</div>
        <Link to="/applications" className="btn btn-jh-outline">Back to Applications</Link>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb small">
          <li className="breadcrumb-item"><Link to="/applications">Applications</Link></li>
          <li className="breadcrumb-item active">{application.company}</li>
        </ol>
      </nav>

      <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-4">
        <div>
          <h3 className="fw-bold mb-1">{application.jobTitle}</h3>
          <p className="text-muted mb-0">{application.company}</p>
        </div>
        <div className="d-flex gap-2">
          <Link to={`/applications/${id}/edit`} className="btn btn-jh-outline">
            <i className="bi bi-pencil me-1"></i> Edit
          </Link>
          <button className="btn btn-outline-danger" onClick={() => setShowDeleteModal(true)}>
            <i className="bi bi-trash me-1"></i> Delete
          </button>
          <Link to="/applications" className="btn btn-light">Back</Link>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-lg-8">
          <div className="jh-card card p-4 shadow-sm mb-3">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="fw-semibold mb-0">Job Information</h6>
              <ApplicationStatus status={application.status} large />
            </div>
            <div className="row g-3">
              <div className="col-md-6">
                <div className="text-muted small">Location</div>
                <div>{application.location || '—'}</div>
              </div>
              <div className="col-md-6">
                <div className="text-muted small">Work Mode</div>
                <div>{application.workMode || '—'}</div>
              </div>
              <div className="col-md-6">
                <div className="text-muted small">Job Type</div>
                <div>{application.jobType || '—'}</div>
              </div>
              <div className="col-md-6">
                <div className="text-muted small">Salary</div>
                <div>{application.salary || '—'}</div>
              </div>
              <div className="col-md-6">
                <div className="text-muted small">Job URL</div>
                <div>
                  {application.jobUrl ? (
                    <a href={application.jobUrl} target="_blank" rel="noreferrer">{application.jobUrl}</a>
                  ) : '—'}
                </div>
              </div>
              <div className="col-md-6">
                <div className="text-muted small">Source</div>
                <div>{application.source || '—'}</div>
              </div>
            </div>
          </div>

          <div className="jh-card card p-4 shadow-sm mb-3">
            <h6 className="fw-semibold mb-4">Timeline</h6>
            <ApplicationTimeline status={application.status} />
          </div>

          <div className="jh-card card p-4 shadow-sm">
            <h6 className="fw-semibold mb-2">Notes</h6>
            <p className="text-muted mb-0">{application.notes || 'No notes added yet.'}</p>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="jh-card card p-4 shadow-sm mb-3">
            <h6 className="fw-semibold mb-3">Recruiter</h6>
            <div className="mb-2">
              <div className="text-muted small">Name</div>
              <div>{application.recruiter?.name || '—'}</div>
            </div>
            <div className="mb-2">
              <div className="text-muted small">Email</div>
              <div>{application.recruiter?.email || '—'}</div>
            </div>
            <div>
              <div className="text-muted small">Phone</div>
              <div>{application.recruiter?.phone || '—'}</div>
            </div>
          </div>

          <div className="jh-card card p-4 shadow-sm">
            <h6 className="fw-semibold mb-3">Follow-up</h6>
            <div className="mb-2">
              <div className="text-muted small">Next Follow-up Date</div>
              <div>{application.followUpDate || '—'}</div>
            </div>
            <div>
              <div className="text-muted small">Follow-up Status</div>
              <div>{application.followUpStatus || '—'}</div>
            </div>
          </div>
        </div>
      </div>

      <Modal
        show={showDeleteModal}
        title="Delete Application"
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        confirmText={deleting ? 'Deleting...' : 'Delete'}
      >
        Are you sure you want to delete the application for <strong>{application.jobTitle}</strong> at{' '}
        <strong>{application.company}</strong>? This action cannot be undone.
      </Modal>
    </DashboardLayout>
  )
}

export default ApplicationDetails
