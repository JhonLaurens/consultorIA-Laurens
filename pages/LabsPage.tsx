
import React from 'react';
import AnimatedText from '../components/AnimatedText';
import { labExperiments } from '../data/mockData';

const LabsPage: React.FC = () => {
  return (
    <div className="pt-24 pb-16 min-h-screen animate-fade-in">
      <div className="container mx-auto px-6">
        <AnimatedText text="The Laboratory." className="text-4xl md:text-6xl font-extrabold text-brand-light mb-4" />
        <p className="text-lg text-gray-400 max-w-3xl mb-12">
          This is where we push boundaries, experiment with emerging technologies, and explore the art of the possible. Our lab is dedicated to research and development in the field of AI and interactive design.
        </p>
        
        <div className="space-y-8">
          {labExperiments.map((exp, index) => (
            <div 
              key={exp.id} 
              className="p-8 bg-brand-gray border-l-4 border-brand-accent rounded-r-lg shadow-lg animate-slide-in-up" 
              style={{ animationDelay: `${0.2 * (index + 1)}s` }}
            >
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-2xl font-bold text-brand-light">{exp.title}</h3>
                <span className={`text-sm font-semibold px-3 py-1 rounded-full ${exp.status === 'Completed' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                  {exp.status}
                </span>
              </div>
              <p className="text-gray-300">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LabsPage;
