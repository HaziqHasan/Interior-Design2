import React, { useEffect, useRef, useState } from 'react';
import { aboutContent, milestones } from '../data/mock';
import { CheckCircle2 } from 'lucide-react';

const About = () => {
  const [visibleMilestones, setVisibleMilestones] = useState(new Set());
  const milestoneRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleMilestones((prev) => new Set([...prev, entry.target.dataset.index]));
          }
        });
      },
      { threshold: 0.3 }
    );

    milestoneRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-24">
          <div>
            <h2
              className="text-4xl md:text-5xl lg:text-6xl font-display text-maroon-900 mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {aboutContent.heading}
            </h2>
            <h3
              className="text-2xl text-maroon-700 mb-8 font-light"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              {aboutContent.subheading}
            </h3>
            <p
              className="text-gray-700 text-lg leading-relaxed mb-6"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              {aboutContent.description}
            </p>
            <p
              className="text-gray-700 text-lg leading-relaxed"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              {aboutContent.philosophy}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {aboutContent.images.map((image, index) => (
              <div
                key={index}
                className={`${
                  index === 0 ? 'col-span-2' : 'col-span-1'
                } overflow-hidden rounded-lg shadow-lg`}
              >
                <img
                  src={image}
                  alt={`Studio ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3
            className="text-3xl md:text-4xl font-display text-maroon-900 text-center mb-16"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Our Journey
          </h3>
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-maroon-200" />
            {milestones.map((milestone, index) => (
              <div
                key={index}
                ref={(el) => (milestoneRefs.current[index] = el)}
                data-index={index}
                className={`relative mb-12 md:mb-16 transform transition-all duration-1000 ${
                  visibleMilestones.has(index.toString())
                    ? 'opacity-100 translate-x-0'
                    : index % 2 === 0
                    ? 'opacity-0 -translate-x-20'
                    : 'opacity-0 translate-x-20'
                }`}
              >
                <div className={`md:flex md:items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className="md:w-1/2 md:px-8">
                    <div className={`${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                      <div
                        className="text-3xl font-display text-maroon-800 mb-2"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {milestone.year}
                      </div>
                      <h4
                        className="text-xl font-semibold text-gray-900 mb-2"
                        style={{ fontFamily: "'Lato', sans-serif" }}
                      >
                        {milestone.title}
                      </h4>
                      <p className="text-gray-600" style={{ fontFamily: "'Lato', sans-serif" }}>
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                  <div className="absolute left-0 md:left-1/2 -ml-2 md:-ml-3 w-4 h-4 md:w-6 md:h-6 rounded-full bg-maroon-700 border-4 border-white shadow-lg" />
                  <div className="md:w-1/2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;