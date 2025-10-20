
import React, { useEffect, useRef } from 'react';
import { projects } from '../data/mockData';
import ProjectCard from '../components/ProjectCard';
import AnimatedText from '../components/AnimatedText';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ProjectsPage: React.FC = () => {
    const gridRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (gridRef.current) {
                gsap.from(gridRef.current.children, {
                    opacity: 0,
                    y: 50,
                    stagger: 0.1,
                    duration: 0.6,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: gridRef.current,
                        start: 'top 85%',
                    },
                });
            }
        }, gridRef);
        return () => ctx.revert();
    }, []);

  return (
    <div className="pt-24 pb-16 min-h-screen animate-fade-in">
      <div className="container mx-auto px-6">
        <AnimatedText text="Our Projects." className="text-4xl md:text-6xl font-extrabold text-brand-light mb-12" />
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
