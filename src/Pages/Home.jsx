import React from 'react'
import Hero from '../Components/Hero'
import AboutSection from '../Components/AboutSection'
import ProblemsSection from '../Components/ProblemSection'
import HowWeWork from '../Components/HowWeWork'
import ProductsSystems from '../Components/ProductSection'
import WhyUs from '../Components/WhyUs'
import Careers from '../Components/Carrer'

const Home = () => {
  return (
    <div>
        <Hero/>
        <AboutSection/>
        <ProblemsSection/>
        <HowWeWork/>
        <ProductsSystems/>
        <WhyUs/>
        <Careers/>
    </div>
  )
}

export default Home