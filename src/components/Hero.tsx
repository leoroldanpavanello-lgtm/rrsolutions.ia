import React from 'react';

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/10 to-black"></div>
      
      <div className="relative z-10 text-center max-w-6xl mx-auto px-6">
        {/* Animated 3D Object */}
        <div className="mb-16 flex justify-center">
          <div className="relative w-32 h-32 md:w-48 md:h-48">
            {/* Rotating Ring */}
            <div className="absolute inset-0 border-4 border-white/20 rounded-full animate-spin-slow"></div>
            <div className="absolute inset-2 border-2 border-white/40 rounded-full animate-reverse-spin"></div>
            <div className="absolute inset-6 border border-white/60 rounded-full animate-pulse"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 md:w-12 md:h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl md:text-7xl lg:text-8xl font-black leading-tight mb-8 animate-fade-in">
          AI AUTOMATION
          <br />
          <span className="text-gray-300">FOR THE FUTURE</span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl md:text-2xl text-gray-400 mb-12 font-light max-w-3xl mx-auto animate-fade-in-delay">
          Sovereign, scalable, and intelligent solutions by RR.ia
        </p>

        {/* CTA Button */}
        <button
          onClick={scrollToContact}
          className="px-8 py-4 bg-white text-black text-lg font-semibold rounded-lg hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 animate-fade-in-delay-2"
        >
          Get Started
        </button>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/10 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 10}s`
            }}
          ></div>
        ))}
      </div>
    </section>
  );
};

export default Hero;