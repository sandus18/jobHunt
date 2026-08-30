import React from 'react'
import FeatureCard from './FeatureCard'

const features = [
  {
    icon: 'bi-kanban',
    title: 'Application Tracking',
    description: 'Keep every job application organized in one place, from wishlist to offer.',
  },
  {
    icon: 'bi-search',
    title: 'Search & Filter',
    description: 'Quickly find applications by company, role, location, status, or date.',
  },
  {
    icon: 'bi-camera-video',
    title: 'Interview Management',
    description: 'Track upcoming interviews with dates, times, and interview types.',
  },
  {
    icon: 'bi-bell',
    title: 'Follow-up Reminders',
    description: 'Never miss a follow-up with clear pending, completed, and overdue views.',
  },
  {
    icon: 'bi-journal-text',
    title: 'Notes Management',
    description: 'Capture interview prep, recruiter conversations, and personal notes.',
  },
  {
    icon: 'bi-bar-chart',
    title: 'Progress Dashboard',
    description: 'See your job search progress at a glance with live statistics.',
  },
]

const FeatureSection = () => {
  return (
    <section id="features" className="py-5">
      <div className="container py-4">
        <div className="text-center mb-5">
          <h2 className="fw-bold" style={{ color: '#14213d' }}>Everything you need to land the job</h2>
          <p className="text-muted">A complete toolkit for organizing your entire job search.</p>
        </div>
        <div className="row g-4">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeatureSection
