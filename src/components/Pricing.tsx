import React from 'react';
import { Check } from 'lucide-react';

const plans = [
  {
    name: "Starter",
    description: "For individuals and small teams",
    price: "$299",
    period: "/month",
    features: [
      "Basic automation workflows",
      "Up to 5 AI agents",
      "Email support",
      "Standard integrations",
      "Monthly reporting"
    ]
  },
  {
    name: "Growth",
    description: "For scaling businesses",
    price: "$899",
    period: "/month",
    features: [
      "Advanced automation workflows",
      "Up to 25 AI agents",
      "Priority support",
      "Custom integrations",
      "Real-time analytics",
      "API access"
    ],
    popular: true
  },
  {
    name: "Enterprise",
    description: "Fully customized automation solutions",
    price: "Custom",
    period: "",
    features: [
      "Unlimited automation workflows",
      "Unlimited AI agents",
      "24/7 dedicated support",
      "White-label solutions",
      "Advanced security",
      "Custom development"
    ]
  }
];

const Pricing = () => {
  return (
    <section className="py-24 px-6 bg-gray-900/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Choose Your Plan</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Flexible pricing options to match your automation needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative p-8 border rounded-xl bg-black/50 transition-all duration-300 hover:scale-105 animate-on-scroll ${
                plan.popular 
                  ? 'border-blue-500 shadow-lg shadow-blue-500/20' 
                  : 'border-gray-700 hover:border-gray-600'
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-gray-400 mb-6">{plan.description}</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-gray-400">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <Check className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                plan.popular
                  ? 'bg-blue-500 text-white hover:bg-blue-600'
                  : 'border border-white text-white hover:bg-white hover:text-black'
              }`}>
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;