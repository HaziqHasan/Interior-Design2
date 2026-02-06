import React, { useState, useEffect, useRef } from 'react';
import { projects } from '../data/mock';
import { ArrowRight } from 'lucide-react';

const Projects = () => {
  const [visibleProjects, setVisibleProjects] = useState(new Set());
  const [flippedProjects, setFlippedProjects] = useState(new Set());
  const projectRefs = useRef([]);

  // Only show first 6 projects
  const displayedProjects = projects.slice(0, 6);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleProjects((prev) => new Set([...prev, entry.target.dataset.id]));
          }
        });
      },
      { threshold: 0.3, rootMargin: '0px 0px -100px 0px' }
    );

    projectRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const handleMouseEnter = (projectId) => {
    setFlippedProjects((prev) => new Set([...prev, projectId]));
  };

  const handleMouseLeave = (projectId) => {
    setFlippedProjects((prev) => {
      const newSet = new Set(prev);
      newSet.delete(projectId);
      return newSet;
    });
  };

  return (
    <section id="projects" className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <div className="text-center mb-20">
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-display text-maroon-900 mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Our Portfolio
          </h2>
          <p
            className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto"
            style={{ fontFamily: "'Lato', sans-serif" }}
          >
            A curated collection of our most distinguished projects
          </p>
        </div>

        <div className="space-y-24">
          {displayedProjects.map((project, index) => {
            const isEven = index % 2 === 1;
            const isVisible = visibleProjects.has(project.id.toString());
            const isFlipped = flippedProjects.has(project.id);

            return (
              <div
                key={project.id}
                ref={(el) => (projectRefs.current[index] = el)}
                data-id={project.id}
                className={`transform transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div
                  className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
                    isEven ? 'lg:grid-flow-dense' : ''
                  }`}
                  onMouseEnter={() => handleMouseEnter(project.id)}
                  onMouseLeave={() => handleMouseLeave(project.id)}
                >
                  {/* Text Content */}
                  <div
                    className={`space-y-6 ${
                      isEven ? 'lg:col-start-2' : 'lg:col-start-1'
                    } transform transition-all duration-700 ${
                      isFlipped
                        ? isEven
                          ? 'lg:translate-x-8 opacity-90'
                          : 'lg:-translate-x-8 opacity-90'
                        : 'translate-x-0 opacity-100'
                    }`}
                  >
                    <div className="inline-block">
                      <span
                        className="text-sm font-medium text-maroon-600 tracking-widest uppercase"
                        style={{ fontFamily: "'Lato', sans-serif" }}
                      >
                        {project.category} • {project.year}
                      </span>
                    </div>
                    <h3
                      className="text-3xl md:text-4xl lg:text-5xl font-display text-maroon-900"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {project.title}
                    </h3>
                    <p
                      className="text-lg text-gray-700 leading-relaxed"
                      style={{ fontFamily: "'Lato', sans-serif" }}
                    >
                      {project.description}
                    </p>
                    <button
                      className="inline-flex items-center gap-2 text-maroon-700 font-medium hover:text-maroon-900 transition-colors duration-300 group"
                      style={{ fontFamily: "'Lato', sans-serif" }}
                    >
                      View Details
                      <ArrowRight className="w-5 h-5 transform group-hover:translate-x-2 transition-transform duration-300" />
                    </button>
                  </div>

                  {/* Image Content */}
                  <div
                    className={`relative overflow-hidden rounded-lg shadow-2xl ${
                      isEven ? 'lg:col-start-1 lg:row-start-1' : 'lg:col-start-2'
                    }`}
                    style={{ perspective: '1500px' }}
                  >
                    <div
                      className={`relative transform transition-all duration-700 ease-out ${
                        isFlipped
                          ? 'scale-105 rotate-y-12'
                          : 'scale-100 rotate-y-0'
                      }`}
                      style={{
                        transformStyle: 'preserve-3d',
                        transform: isFlipped
                          ? isEven
                            ? 'rotateY(-8deg) scale(1.05)'
                            : 'rotateY(8deg) scale(1.05)'
                          : 'rotateY(0deg) scale(1)'
                      }}
                    >
                      <div className="aspect-[4/3] overflow-hidden rounded-lg">
                        <img
                          src={project.image}
                          alt={project.title}
                          className={`w-full h-full object-cover transition-all duration-700 ${
                            isFlipped ? 'scale-110 brightness-110' : 'scale-100 brightness-100'
                          }`}
                          loading="lazy"
                        />
                      </div>
                      {isFlipped && (
                        <div className="absolute inset-0 bg-gradient-to-br from-maroon-900/20 via-transparent to-maroon-900/20 pointer-events-none transition-opacity duration-700" />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;