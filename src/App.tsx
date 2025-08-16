import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import CaseStudies from './components/CaseStudies';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import CallToAction from './components/CallToAction';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollAnimations from './components/ScrollAnimations';

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <ScrollAnimations />
      <Header />
      <Hero />
      <About />
      <Services />
      <CaseStudies />
      <Testimonials />
      <Pricing />
      <CallToAction />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;