import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problem from './components/Problem';
import HowItWorks from './components/HowItWorks';
import Comparison from './components/Comparison';
import PhoneMockups from './components/PhoneMockups';
import FAQ from './components/FAQ';
import Waitlist from './components/Waitlist';


const App = () => {
  return (
    <div className="antialiased selection:bg-red selection:text-paper">
      <Navbar />
      <Hero />
      <Problem />
      <HowItWorks />
      <Comparison />
      <PhoneMockups />
      <FAQ />
      <Waitlist />

    </div>
  );
};

export default App;
