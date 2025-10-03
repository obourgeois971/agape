import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Mission from './components/Mission';
import Programs from './components/Programs';
import SupportSystems from './components/SupportSystems';
import EconomicStability from './components/EconomicStability';
import HealthWellbeing from './components/HealthWellbeing';
import ParentalSkills from './components/ParentalSkills';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [activeSection, setActiveSection] = useState('accueil');

  return (
    <div className="min-h-screen overflow-hidden">
      <Header
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />
      {activeSection === 'accueil' && <Hero />}
      {activeSection === 'mission' && <Mission />}
      {activeSection === 'programmes' && (
        <>
          <Programs />
          <SupportSystems />
          <EconomicStability />
          <HealthWellbeing />
          <ParentalSkills />
        </>
      )}
      {activeSection === 'contact' && <Contact />}
      <Footer />
    </div>
  );
}

export default App;
