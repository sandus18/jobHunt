import React from 'react'

const steps = [
  {
    number: 1,
    title: 'Add Your Applications',
    description: 'Log every job you apply to with company, role, and key details.',
  },
  {
    number: 2,
    title: 'Track Your Progress',
    description: 'Move applications through statuses as you hear back from recruiters.',
  },
  {
    number: 3,
    title: 'Follow Up & Get Hired',
    description: 'Stay on top of follow-ups and interviews until you land the offer.',
  },
]

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-5 bg-white">
      <div className="container py-4">
        <div className="text-center mb-5">
          <h2 className="fw-bold" style={{ color: '#14213d' }}>How It Works</h2>
          <p className="text-muted">Three simple steps to a more organized job search.</p>
        </div>
        <div className="row g-4">
          {steps.map((s) => (
            <div className="col-md-4 text-center" key={s.number}>
              <div className="jh-step-number mx-auto mb-3">{s.number}</div>
              <h5 className="fw-semibold">{s.title}</h5>
              <p className="text-muted">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
