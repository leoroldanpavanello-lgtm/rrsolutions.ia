import React from 'react';

const CallToAction = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-32 px-6">
      <div className="max-w-4xl mx-auto text-center animate-on-scroll">
        <h2 className="text-5xl md:text-7xl font-bold mb-12 leading-tight">
          Ready to Automate
          <br />
          <span className="text-gray-400">with AI?</span>
        </h2>
        
        <button
          onClick={scrollToContact}
          className="px-12 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xl font-semibold rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
        >
          Let's Talk
        </button>
      </div>
    </section>
  );
};

export default CallToAction;