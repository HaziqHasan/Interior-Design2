import React from 'react';
import { Instagram, Phone, Mail, MapPin } from 'lucide-react';
import { businessInfo } from '../data/mock';

const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
    }
  };

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Projects', id: 'projects' },
    { name: 'About', id: 'about' },
    { name: 'Testimonials', id: 'testimonials' }
  ];

  return (
    <footer className="bg-maroon-950 text-white py-16">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3
              className="text-3xl font-display mb-3"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {businessInfo.name}
            </h3>
            <p
              className="text-maroon-300 text-sm tracking-wide mb-6"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              {businessInfo.tagline}
            </p>
            <a
              href={businessInfo.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white hover:text-maroon-300 transition-colors duration-300 group"
            >
              <div className="w-10 h-10 rounded-full bg-maroon-800 flex items-center justify-center group-hover:bg-maroon-700 transition-colors duration-300">
                <Instagram className="w-5 h-5" />
              </div>
              <span style={{ fontFamily: "'Lato', sans-serif" }}>{businessInfo.instagram}</span>
            </a>
          </div>

          <div>
            <h4
              className="text-lg font-semibold mb-4"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              Navigation
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-maroon-200 hover:text-white transition-colors duration-300"
                    style={{ fontFamily: "'Lato', sans-serif" }}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4
              className="text-lg font-semibold mb-4"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${businessInfo.phone}`}
                  className="flex items-start gap-3 text-maroon-200 hover:text-white transition-colors duration-300 group"
                >
                  <Phone className="w-5 h-5 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                  <span style={{ fontFamily: "'Lato', sans-serif" }}>{businessInfo.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${businessInfo.email}`}
                  className="flex items-start gap-3 text-maroon-200 hover:text-white transition-colors duration-300 group"
                >
                  <Mail className="w-5 h-5 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                  <span style={{ fontFamily: "'Lato', sans-serif" }}>{businessInfo.email}</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4
              className="text-lg font-semibold mb-4"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              Location
            </h4>
            <div className="flex items-start gap-3 text-maroon-200">
              <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <p style={{ fontFamily: "'Lato', sans-serif" }}>{businessInfo.address}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-maroon-800 pt-8">
          <p
            className="text-center text-maroon-300 text-sm"
            style={{ fontFamily: "'Lato', sans-serif" }}
          >
            © {new Date().getFullYear()} {businessInfo.name}. All rights reserved. Crafted with excellence.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;