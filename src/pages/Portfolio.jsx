import React from 'react'
import {CustomCursor} from '../components/CustomCursor'
import {Navigation} from '../components/Navigation'
import {HeroSection} from '../components/HeroSection'
import {About} from '../components/about'
import {SkillsSection} from '../components/SkillsSection'
import {ProjectSection} from '../components/ProjectSection'
import {Experiment} from '../components/Experiment'
import {Contact} from '../components/Contact'
import { Footer } from '../components/Footer'

const Portfolio = () => {
  return (
    <>
     <CustomCursor/>
     <Navigation/>

     <main>
        <HeroSection/>
        <About/>
        <SkillsSection/>
        <ProjectSection/>
        <Experiment/>
        <Contact/>    
    </main> 
    <Footer/>
    </>
  )
}

export default Portfolio
