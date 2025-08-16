import React from 'react';
import { ShoppingCart, Building2, User } from 'lucide-react';

const cases = [
  {
    icon: ShoppingCart,
    title: "E-commerce Automation",
    description: "AI chatbots and automated fulfillment systems that increased conversion by 45% and reduced response time by 80%."
  },
  {
    icon: Building2,
    title: "Enterprise Workflows",
    description: "AI agents coordinating cross-functional teams, automating approvals, and streamlining operations for Fortune 500 companies."
  },
  {
    icon: User,
    title: "Creators & Solopreneurs",
    description: "Personal productivity AI that manages schedules, automates content creation, and handles routine tasks efficiently."
  }
];

const CaseStudies = () => {
  return (
    <section className="py-24 px-6 bg-gray-900/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Case Studies</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Real-world success stories from our AI automation implementations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cases.map((caseStudy, index) => (
            <div
              key={index}
              className="group p-8 border border-gray-700 rounded-xl bg-black/50 hover:bg-gray-900/30 transition-all duration-300 animate-on-scroll"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="mb-6">
                <caseStudy.icon className="w-12 h-12 text-blue-400" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">{caseStudy.title}</h3>
              <p className="text-gray-400 leading-relaxed">{caseStudy.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;