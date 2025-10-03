import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Mission from './components/Mission';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SupportSystems from './components/SupportSystems';
import EconomicStability from './components/EconomicStability';
import HealthWellbeing from './components/HealthWellbeing';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Mission />
      <SupportSystems />
      <EconomicStability />
      <HealthWellbeing />
      {/* <Programs /> */}
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
