import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { heroSlides, businessInfo } from '../data/mock';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSlide]);

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    setTimeout(() => setIsAnimating(false), 800);
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
    setTimeout(() => setIsAnimating(false), 800);
  };

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0 grid grid-cols-1 lg:grid-cols-2 gap-0">
        <div className="relative z-20 flex items-center justify-center bg-white px-6 md:px-12 lg:px-16">
          <div className="max-w-xl">
            <h1
              className={`text-5xl md:text-6xl lg:text-7xl font-display text-maroon-900 mb-6 transition-all duration-1000 ${
                isAnimating ? 'opacity-0 translate-x-10' : 'opacity-100 translate-x-0'
              }`}
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {heroSlides[currentSlide].title}
            </h1>
            <p
              className={`text-xl md:text-2xl text-gray-700 font-light italic transition-all duration-1000 delay-200 ${
                isAnimating ? 'opacity-0 translate-x-10' : 'opacity-100 translate-x-0'
              }`}
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              "{heroSlides[currentSlide].subtitle}"
            </p>
            <div className="mt-12 pt-8 border-t border-maroon-200">
              <h2
                className="text-2xl font-display text-maroon-800 mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {businessInfo.name}
              </h2>
              <p
                className="text-sm text-maroon-600 tracking-widest"
                style={{ fontFamily: "'Lato', sans-serif" }}
              >
                {businessInfo.tagline}
              </p>
            </div>
          </div>
        </div>

        <div className="relative h-full">
          {heroSlides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
                loading={index === 0 ? 'eager' : 'lazy'}
              />
            </div>
          ))}

          <button
            onClick={handlePrev}
            className="absolute left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 flex items-center justify-center bg-white/20 backdrop-blur-sm hover:bg-maroon-700/80 text-white rounded-full transition-all duration-300 hover:scale-110"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 flex items-center justify-center bg-white/20 backdrop-blur-sm hover:bg-maroon-700/80 text-white rounded-full transition-all duration-300 hover:scale-110"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  if (!isAnimating) {
                    setIsAnimating(true);
                    setCurrentSlide(index);
                    setTimeout(() => setIsAnimating(false), 800);
                  }
                }}
                className={`h-1 rounded-full transition-all duration-500 ${
                  index === currentSlide ? 'w-12 bg-white' : 'w-8 bg-white/50 hover:bg-white/75'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;