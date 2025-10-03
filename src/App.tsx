import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Mission from './components/Mission';
import Programs from './components/Programs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SupportSystems from './components/SupportSystems';
import EconomicStability from './components/EconomicStability';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Mission />
      <SupportSystems />
      <EconomicStability />
      <Programs />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
