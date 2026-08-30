import React, { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import DashboardLayout from '../components/Layout/DashboardLayout'
import ApplicationForm from '../components/Applications/ApplicationForm'
import Loader from '../components/Common/Loader'
import { getApplication, updateApplication } from '../services/applicationService'

const EditApplication = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [application, setApplication] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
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

  const handleSubmit = async (form) => {
    setSubmitting(true)
    setError('')
    try {
      const updates = {
        company: form.company,
        jobTitle: form.jobTitle,
        location: form.location,
        workMode: form.workMode,
        jobType: form.jobType,
        salary: form.salary,
        status: form.status,
        appliedDate: form.appliedDate,
        jobUrl: form.jobUrl,
        source: form.source,
        recruiter: { name: form.recruiterName, email: form.recruiterEmail, phone: '' },
        notes: form.notes,
        followUpDate: form.followUpDate,
        updatedAt: new Date().toISOString().slice(0, 10),
      }
      await updateApplication(id, updates)
      navigate(`/applications/${id}`)
    } catch (err) {
      setError('Unable to update application. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <DashboardLayout>
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb small">
          <li className="breadcrumb-item"><Link to="/applications">Applications</Link></li>
          <li className="breadcrumb-item active">Edit Application</li>
        </ol>
      </nav>
      <h3 className="fw-bold mb-4">Edit Application</h3>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <Loader fullPage label="Loading application..." />
      ) : (
        application && (
          <div className="jh-card card p-4 shadow-sm">
            <ApplicationForm
              initialData={application}
              onSubmit={handleSubmit}
              onCancel={() => navigate(`/applications/${id}`)}
              submitting={submitting}
            />
          </div>
        )
      )}
    </DashboardLayout>
  )
}

export default EditApplication
