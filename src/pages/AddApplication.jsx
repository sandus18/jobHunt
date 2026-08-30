import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import DashboardLayout from '../components/Layout/DashboardLayout'
import ApplicationForm from '../components/Applications/ApplicationForm'
import useAuth from '../hooks/useAuth'
import { createApplication } from '../services/applicationService'

const AddApplication = () => {
  const { currentUser } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (form) => {
    setSubmitting(true)
    setError('')
    try {
      const today = new Date().toISOString().slice(0, 10)
      const newApplication = {
        id: `app${Date.now()}`,
        userId: currentUser.id,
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
        followUpStatus: form.followUpDate ? 'Pending' : '',
        createdAt: today,
        updatedAt: today,
      }
      await createApplication(newApplication)
      navigate('/applications')
    } catch (err) {
      setError('Unable to save application. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <DashboardLayout>
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb small">
          <li className="breadcrumb-item"><Link to="/applications">Applications</Link></li>
          <li className="breadcrumb-item active">Add Application</li>
        </ol>
      </nav>
      <h3 className="fw-bold mb-4">Add Application</h3>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="jh-card card p-4 shadow-sm">
        <ApplicationForm
          onSubmit={handleSubmit}
          onCancel={() => navigate('/applications')}
          submitting={submitting}
        />
      </div>
    </DashboardLayout>
  )
}

export default AddApplication
