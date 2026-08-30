import React from 'react'
import LandingNavbar from '../components/Landing/LandingNavbar'
import HeroSection from '../components/Landing/HeroSection'
import FeatureSection from '../components/Landing/FeatureSection'
import HowItWorks from '../components/Landing/HowItWorks'
import CTASection from '../components/Landing/CTASection'
import Footer from '../components/Landing/Footer'

const Landing = () => {
  return (
    <div>
      <LandingNavbar />
      <HeroSection />
      <FeatureSection />
      <HowItWorks />
      <CTASection />
      <Footer />
    </div>
  )
}

export default Landing
