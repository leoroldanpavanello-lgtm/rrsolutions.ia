import React from 'react';

const Footer = () => {
  return (
    <footer className="py-16 px-6 border-t border-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between mb-8">
          {/* Logo and Tagline */}
          <div className="text-center md:text-left mb-6 md:mb-0">
            <h3 className="text-2xl font-bold mb-2">RR.ia</h3>
            <p className="text-gray-400">AI Automation Agency</p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center justify-center md:justify-end space-x-8">
            <a href="#docs" className="text-gray-400 hover:text-white transition-colors">
              Docs
            </a>
            <a href="#blog" className="text-gray-400 hover:text-white transition-colors">
              Blog
            </a>
            <a href="#subscribe" className="text-gray-400 hover:text-white transition-colors">
              Subscribe
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Discord
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Telegram
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              X
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-500">© RR.ia 2025. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;