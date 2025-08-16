import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      alert('Thank you for your message! We\'ll get back to you soon.');
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 px-6 bg-gray-900/20">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Get In Touch</h2>
          <p className="text-xl text-gray-400">
            Ready to transform your business with AI automation? Let's discuss your needs.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 animate-on-scroll">
          <div>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full px-6 py-4 bg-black border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-white transition-colors ${
                errors.name ? 'border-red-500' : 'border-gray-700'
              }`}
            />
            {errors.name && <p className="mt-2 text-red-500 text-sm">{errors.name}</p>}
          </div>

          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-6 py-4 bg-black border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-white transition-colors ${
                errors.email ? 'border-red-500' : 'border-gray-700'
              }`}
            />
            {errors.email && <p className="mt-2 text-red-500 text-sm">{errors.email}</p>}
          </div>

          <div>
            <textarea
              name="message"
              placeholder="Tell us about your automation needs..."
              rows={6}
              value={formData.message}
              onChange={handleChange}
              className={`w-full px-6 py-4 bg-black border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-white transition-colors resize-none ${
                errors.message ? 'border-red-500' : 'border-gray-700'
              }`}
            />
            {errors.message && <p className="mt-2 text-red-500 text-sm">{errors.message}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-white text-black text-lg font-semibold rounded-lg hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;