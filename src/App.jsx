import React from 'react'

// Supports weights 100-900
import '@fontsource-variable/fraunces';
import '@fontsource/poppins';


import Header from './components/Header'
import HeroSection from './components/HeroSection'
import StatsSection from './components/StatsSection';
import CommunitySection from './components/CommunitySection';
import AboutSection from './components/AboutSection';
import TeamSection from './components/TeamSection';
import Comentarios from './components/Comentarios';
import Lasterhero from './components/Lasterhero';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with split background */}
      <div className="relative">
        {/* Background Color Split - Full Height for Hero */}
        <div className="absolute inset-0 flex">
          <div className="w-1/2" style={{ backgroundColor: '#F9F5E8' }}></div>
          <div className="w-1/2" style={{ backgroundColor: '#FDD65B' }}></div>
        </div>
        
        {/* Hero Content */}
        <div className="relative z-10">
          <Header />
          <HeroSection />
        </div>
      </div>
      
      {/* About Section */}
      <StatsSection />
      <CommunitySection />
      <AboutSection />
      <TeamSection />
      <Comentarios />
      <Lasterhero />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App