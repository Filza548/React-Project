import React from 'react'
import { Navigation } from '/src/Component/Navigation.jsx';
import NavbarComponent from '../Component/SecondNavigation.jsx'
import HeroSection from '../Component/HeroSection.jsx'
import MultipleGameOption from '../Component/MultipleGameOption.jsx'
import DoubleContentSection from '../Component/DoubleContentSection.jsx'
import AgainTry from '../Component/AgainTry.jsx'
import EightContentSection from '../Component/EightContentSection.jsx';
import NineContentSection from '../Component/NineContentSection.jsx';
import TenContentSection from '../Component/TenContentSection.jsx';
import ElevenContentSection from '../Component/ElevenContentSection.jsx'
import FooterSection from '../Component/FooterSection.jsx'


const Home = () => {
  return (
    <>
    
    <Navigation/>
    <NavbarComponent/>
    <HeroSection/>
    <MultipleGameOption/>
    <AgainTry/>
    <DoubleContentSection/>
    <EightContentSection/>
    <NineContentSection/>
    <TenContentSection/>
    <ElevenContentSection/>
    <FooterSection/>
    </>
  )
}

export default Home
