import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    quote: "RR.ia helped us reduce manual workload by 70%. Their AI agents are game-changers.",
    author: "Sarah Chen",
    position: "CTO, TechFlow Inc."
  },
  {
    quote: "Professional, fast, and visionary — the future of automation is here.",
    author: "Marcus Rodriguez",
    position: "Founder, ScaleUp Ventures"
  },
  {
    quote: "The custom AI solutions transformed our entire operations. Incredible ROI.",
    author: "Emily Watson",
    position: "Operations Director, GlobalTech"
  }
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">What Our Clients Say</h2>
        </div>

        <div className="relative">
          <div className="text-center animate-on-scroll">
            <blockquote className="text-2xl md:text-3xl font-light leading-relaxed mb-8 text-gray-200 max-w-4xl mx-auto">
              "{testimonials[current].quote}"
            </blockquote>
            <div className="text-gray-400">
              <p className="font-semibold text-white">{testimonials[current].author}</p>
              <p>{testimonials[current].position}</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center mt-12 space-x-4">
            <button
              onClick={prevTestimonial}
              className="p-2 border border-gray-600 rounded-full hover:border-white transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === current ? 'bg-white' : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="p-2 border border-gray-600 rounded-full hover:border-white transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;