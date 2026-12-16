import React from 'react'
import Navbar from '../components/common/Navbar'
import Hero from '../components/common/Hero'
import BenefitBar from '../components/common/BenefitBar'
import HowItWorks from '../components/common/HowItWork'
import TemplateShowcase from '../components/common/TemplateShowcase'
import Testimonials from '../components/common/Testimonial'
import Footer from '../components/common/Footer'

const Home = () => {
  return (
    <div>
      <Navbar />
      <Hero/>
      <BenefitBar/>
      <HowItWorks/>
      <TemplateShowcase/>
      <Testimonials/>
      <Footer/>
    </div>
  )
}

export default Home
