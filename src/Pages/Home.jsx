import React from 'react'
import Hero from '../Component/Hero'
import WhoWeAre from '../Component/WhoWeAre'
import CoreStrengths from '../Component/CoreStrength'
import About from '../Component/About'
import MissionVisionValues from '../Component/MissionVisionValues'
import Services from '../Component/Services'
import OurProcess from '../Component/OurProcess'
import EnterpriseSolutions from '../Component/EnterpriseSolutions'
import Contact from '../Component/Contact'

const Home = () => {
  return (
    <div>
        <Hero/>
        <WhoWeAre/>
        <CoreStrengths/>
        <About/>
        <MissionVisionValues/>
        <Services/>
        <OurProcess/>
        <EnterpriseSolutions/>
        <Contact/>
    </div>
  )
}

export default Home