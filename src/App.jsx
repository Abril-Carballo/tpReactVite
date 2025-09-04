import React from 'react'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import StatsSection from './components/StatsSection';
import CommunitySection from './components/CommunitySection';


function App() {
  return (
    <div className="min-h-screen relative">
      {/* Background Color Split - Full Height */}
      <div className="absolute inset-0 flex">
        <div className="w-1/2" style={{ backgroundColor: '#F9F5E8' }}></div>
        <div className="w-1/2" style={{ backgroundColor: '#FDD65B' }}></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        <Header />
        <HeroSection />
        <StatsSection />    
        <CommunitySection />
      </div>
    </div>
  );
};


export default App