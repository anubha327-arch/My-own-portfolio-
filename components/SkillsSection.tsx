
import React from 'react';
import { SPECIALTIES } from '../constants';

const SkillsSection: React.FC = () => {
  const categories = ['Brewing', 'Sourcing', 'Bakery', 'Vibe'];

  return (
    <section id="skills" className="py-24 px-6 bg-[#080a0f]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-sm font-bold text-amber-500 uppercase tracking-[0.2em] mb-4">Our Craft</h2>
          <h3 className="text-4xl md:text-5xl font-bold">The Aura Experience</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map(cat => (
            <div key={cat} className="space-y-6">
              <h4 className="text-xl font-bold border-b border-slate-800 pb-2 text-slate-300">{cat}</h4>
              <div className="space-y-4">
                {SPECIALTIES.filter(s => s.category === cat).map(skill => (
                  <div key={skill.name} className="group">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-400 group-hover:text-amber-400 transition-colors">{skill.name}</span>
                      <span className="text-slate-500 italic">Excellent</span>
                    </div>
                    <div className="h-1 w-full bg-slate-900 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-amber-600 rounded-full transition-all duration-1000 ease-out group-hover:bg-amber-400 shadow-[0_0_8px_rgba(217,119,6,0.5)]" 
                        style={{ width: `${skill.rating}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
