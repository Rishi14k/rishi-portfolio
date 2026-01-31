import React from 'react'
import CustomeCursor from '../components/CustomeCursor'
import Navigation from '../components/Navigation'
import HeroSection from '../components/HeroSection'
import About from '../components/about'
import SkillsSection from '../components/SkillsSection'
import ProjectSection from '../components/ProjectSection'
import Expriment from '../components/Expriment'
import Contact from '../components/Contact'

const Portfolio = () => {
  return (
    <>
     <CustomeCursor/>
     <Navigation/>

     <main>
        <HeroSection/>
        <About/>
        <SkillsSection/>
        <ProjectSection/>
        <Expriment/>
        <Contact/>    
    </main> 
    </>
  )
}

export default Portfolio
