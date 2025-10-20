
import React from 'react';
import type { Project } from '../data/mockData';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="group relative overflow-hidden rounded-lg bg-brand-gray border border-gray-800 shadow-lg transition-all duration-500 hover:shadow-brand-accent/20 hover:-translate-y-2">
      <img
        src={project.imageUrl}
        alt={project.title}
        className="w-full h-60 object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
      <div className="absolute bottom-0 left-0 p-6 w-full">
        <h3 className="text-xl font-bold text-brand-light">{project.title}</h3>
        <p className="text-gray-300 mt-2 text-sm opacity-0 transition-opacity duration-500 group-hover:opacity-100 h-0 group-hover:h-auto">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mt-4">
          {project.technologies.map((tech) => (
            <span key={tech} className="bg-brand-accent/20 text-brand-accent text-xs font-semibold px-2 py-1 rounded-full">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
