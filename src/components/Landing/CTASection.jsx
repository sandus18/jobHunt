import React from 'react'
import { Link } from 'react-router-dom'

const CTASection = () => {
  return (
    <section className="py-5">
      <div className="container">
        <div className="jh-cta text-center text-white p-5">
          <h2 className="fw-bold mb-2">Ready to organize your job search?</h2>
          <p className="mb-4 text-white-50">Join JobHunt today and never lose track of an application again.</p>
          <Link to="/register" className="btn btn-jh-primary btn-lg px-4">
            Get Started
          </Link>
        </div>
      </div>
    </section>
  )
}

export default CTASection
