import React, { useState } from 'react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="text-2xl font-bold tracking-tight">
            RR.ia
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#subscribe" className="text-gray-300 hover:text-white transition-colors">
              Subscribe
            </a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">
              X
            </a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">
              Discord
            </a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">
              Telegram
            </a>
            <a href="#blog" className="text-gray-300 hover:text-white transition-colors">
              Blog
            </a>
            <a 
              href="#docs" 
              className="px-4 py-2 border border-white/20 rounded-lg text-white hover:bg-white hover:text-black transition-all duration-300"
            >
              View Docs
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            <div className="w-6 h-6 flex flex-col justify-around">
              <span className={`block h-0.5 w-full bg-white transition-transform ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`block h-0.5 w-full bg-white transition-opacity ${isOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block h-0.5 w-full bg-white transition-transform ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-800">
            <div className="flex flex-col space-y-4 pt-4">
              <a href="#subscribe" className="text-gray-300 hover:text-white transition-colors">
                Subscribe
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                X
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                Discord
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                Telegram
              </a>
              <a href="#blog" className="text-gray-300 hover:text-white transition-colors">
                Blog
              </a>
              <a 
                href="#docs" 
                className="px-4 py-2 border border-white/20 rounded-lg text-white hover:bg-white hover:text-black transition-all duration-300 text-center"
              >
                View Docs
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;