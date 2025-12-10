import React, { useState } from 'react';
import Navbar from '../components/Nav/navbar'; 
import HeroSection from '../components/HeroSection/HeroSection';
import HowItWorks from '../components/Body/Howitworks';
import Packages from '../components/Body/Packages';
import Footer from '../components/Footer/Footer';

const LandingPage = () => {

  return (
    <div className='landing-page'>
      <Navbar/>
      <HeroSection/>
      <HowItWorks/>
      <Packages/>
      <Footer/>
    </div>
  )
};

export default LandingPage;
