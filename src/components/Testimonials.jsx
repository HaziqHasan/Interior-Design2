import React, { useState, useEffect } from 'react';
import { testimonials } from '../data/mock';
import { Card, CardContent } from './ui/card';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [isPaused]);

  const visibleTestimonials = [
    testimonials[currentIndex],
    testimonials[(currentIndex + 1) % testimonials.length],
    testimonials[(currentIndex + 2) % testimonials.length]
  ];

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-gradient-to-br from-maroon-50 via-white to-maroon-50">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-display text-maroon-900 mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Client Testimonials
          </h2>
          <p
            className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto"
            style={{ fontFamily: "'Lato', sans-serif" }}
          >
            What our discerning clients say about their experience
          </p>
        </div>

        <div
          className="grid md:grid-cols-3 gap-8 mb-8"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {visibleTestimonials.map((testimonial, index) => (
            <Card
              key={`${testimonial.id}-${currentIndex}`}
              className={`border-0 shadow-xl hover:shadow-2xl transition-all duration-700 transform ${
                index === 0 ? 'scale-100' : 'scale-95 opacity-90'
              } hover:scale-100 hover:opacity-100`}
            >
              <CardContent className="p-8">
                <Quote className="w-10 h-10 text-maroon-300 mb-4" />
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-maroon-600 text-maroon-600" />
                  ))}
                </div>
                <p
                  className="text-gray-700 leading-relaxed mb-6 italic"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  "{testimonial.review}"
                </p>
                <div className="border-t border-gray-200 pt-4">
                  <div
                    className="font-semibold text-maroon-900 mb-1"
                    style={{ fontFamily: "'Lato', sans-serif" }}
                  >
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-600" style={{ fontFamily: "'Lato', sans-serif" }}>
                    {testimonial.project}
                  </div>
                  <div className="text-sm text-maroon-600" style={{ fontFamily: "'Lato', sans-serif" }}>
                    {testimonial.location}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex justify-center gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all duration-500 ${
                index === currentIndex ? 'w-8 bg-maroon-700' : 'w-2 bg-maroon-300 hover:bg-maroon-500'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;