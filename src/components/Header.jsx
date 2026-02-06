import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { businessInfo } from '../data/mock';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
      setIsMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Projects', id: 'projects' },
    { name: 'About', id: 'about' },
    { name: 'Testimonials', id: 'testimonials' }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex items-center justify-between h-20">
          <button
            onClick={() => scrollToSection('home')}
            className="flex flex-col group"
          >
            <span
              className={`text-2xl md:text-3xl font-display transition-colors duration-300 ${
                isScrolled ? 'text-maroon-900' : 'text-white'
              } group-hover:text-maroon-700`}
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {businessInfo.name}
            </span>
            <span
              className={`text-xs tracking-widest transition-colors duration-300 ${
                isScrolled ? 'text-maroon-600' : 'text-white/90'
              }`}
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              {businessInfo.tagline}
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`text-sm font-medium tracking-wide transition-all duration-300 relative group ${
                  isScrolled ? 'text-gray-700 hover:text-maroon-700' : 'text-white hover:text-maroon-200'
                }`}
                style={{ fontFamily: "'Lato', sans-serif" }}
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-maroon-700 transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors duration-300 ${
              isScrolled ? 'text-maroon-900 hover:bg-maroon-50' : 'text-white hover:bg-white/10'
            }`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          isMobileMenuOpen ? 'max-h-80' : 'max-h-0'
        }`}
      >
        <nav className="bg-white border-t border-gray-200 py-4">
          {navLinks.map((link, index) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="block w-full text-left px-6 py-3 text-gray-700 hover:bg-maroon-50 hover:text-maroon-700 transition-colors duration-300"
              style={{
                fontFamily: "'Lato', sans-serif'",
                animationDelay: `${index * 50}ms`
              }}
            >
              {link.name}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;