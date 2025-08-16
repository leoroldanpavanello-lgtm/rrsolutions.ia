import React from 'react';
import { Zap, Bot, BarChart3, Link } from 'lucide-react';

const services = [
  {
    icon: Zap,
    title: "Process Automation",
    description: "Automating repetitive business workflows with intelligent AI systems."
  },
  {
    icon: Bot,
    title: "Custom AI Agents",
    description: "Tailored autonomous systems designed specifically for your company needs."
  },
  {
    icon: BarChart3,
    title: "Data Intelligence",
    description: "Smart pipelines and AI-powered dashboards for better decision making."
  },
  {
    icon: Link,
    title: "Integrations",
    description: "Connecting tools like Slack, Notion, CRMs, and APIs seamlessly."
  }
];

const Services = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Solutions</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Comprehensive AI automation services tailored to transform your business
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 border border-gray-800 rounded-xl hover:border-gray-600 transition-all duration-300 hover:scale-105 animate-on-scroll"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="mb-6">
                <service.icon className="w-12 h-12 text-white group-hover:text-blue-400 transition-colors" />
              </div>
              <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;