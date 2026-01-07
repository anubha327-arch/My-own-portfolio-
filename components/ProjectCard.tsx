
import React, { useState } from 'react';
import { MenuItem } from '../types';

interface MenuCardProps {
  project: MenuItem; // Keep prop name same to minimize App.tsx changes
}

const ProjectCard: React.FC<MenuCardProps> = ({ project }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div 
      className={`group relative glass-effect rounded-[2.5rem] overflow-hidden transition-all duration-700 h-fit ${
        isExpanded ? 'ring-2 ring-amber-500/50 scale-[1.02]' : 'hover:-translate-y-2 hover:border-amber-500/30'
      }`}
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <img 
          src={project.imageUrl} 
          alt={project.title} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e14] via-transparent to-transparent opacity-80"></div>
        <div className="absolute bottom-4 left-6 flex flex-wrap gap-2">
          {project.tags.slice(0, 3).map(tag => (
            <span key={tag} className="px-3 py-1 bg-amber-600/80 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="p-8">
        <h3 className="text-3xl font-bold mb-3 text-slate-100 group-hover:text-amber-400 transition-colors">
          {project.title}
        </h3>
        <p className="text-slate-400 text-sm mb-6 leading-relaxed">
          {project.description}
        </p>

        <div className={`space-y-6 overflow-hidden transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-[500px] opacity-100 mb-8' : 'max-h-0 opacity-0'}`}>
          <div className="pt-4 border-t border-slate-800">
            <h4 className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-2 flex items-center gap-2">
              <span className="w-4 h-[1px] bg-amber-500"></span> Tasting Notes
            </h4>
            <p className="text-slate-300 text-sm leading-relaxed italic">
              "{project.tastingNotes}"
            </p>
          </div>
          
          <div className="pt-2">
            <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-2 flex items-center gap-2">
              <span className="w-4 h-[1px] bg-emerald-400"></span> Origin Story
            </h4>
            <p className="text-slate-300 text-sm leading-relaxed">
              {project.origin}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-800/50">
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-xs font-bold text-slate-400 hover:text-amber-400 transition-colors flex items-center gap-1 group/btn"
          >
            {isExpanded ? 'Hide Info' : 'More Details'}
            <svg 
              className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : 'group-hover:translate-y-0.5'}`} 
              fill="none" viewBox="0 0 24 24" stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          <button className="flex items-center gap-2 py-2.5 px-5 bg-amber-600/10 hover:bg-amber-600 rounded-xl text-xs font-bold text-amber-500 hover:text-white transition-all group/link">
            Add to Order
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
