import React from 'react';
import { motion } from 'motion/react';
import { curriculumLevels } from '../data/curriculum';
import { Link } from 'react-router-dom';
import { Bot, Code, Cpu, Network, Rocket, Sparkles, Terminal, HeartHandshake, HeartPulse, Apple, Landmark, Workflow, Boxes, Map } from 'lucide-react';

const icons = {
  "life-foundations": HeartHandshake,
  "health-wellness": HeartPulse,
  "financial-intelligence": Landmark,
  "systems-leverage": Workflow,
  "business-dev": Terminal,
  "digital-infrastructure": Boxes,
  "community-sovereignty": Map,
  "capstone": Rocket,
};

export default function Tracks() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-12 pb-12"
    >
      <header className="border-b border-brand-line pb-8">
        <h1 className="impact-sub">Courses</h1>
        <p className="text-xl opacity-80 mt-6 font-light max-w-2xl text-brand-ink/80 font-serif">The tactical breakdown of wealth, automation, and systemic independence.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-4">
        {curriculumLevels.map((track, index) => {
          const Icon = icons[track.id as keyof typeof icons] || Code;
          
          return (
            <Link key={track.id} to={`/tracks/${track.id}`}>
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                className="brutalist-card p-8 group flex flex-col h-full relative overflow-hidden"
              >
                <div className="mb-8 flex items-center justify-between z-10 relative">
                  <div className="w-16 h-16 border-2 border-brand-ink flex items-center justify-center text-brand-ink bg-brand-bg group-hover:bg-brand-accent group-hover:text-white transition-colors">
                    <Icon className="w-8 h-8" />
                  </div>
                </div>
                
                <div className="absolute inset-0 z-0 opacity-10 group-hover:opacity-20 transition-opacity">
                  <img src={track.image} alt={track.title} referrerPolicy="no-referrer" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
                
                <div className="relative z-10">
                  <h2 className="text-2xl font-bold uppercase mb-2 leading-tight">
                    {track.title}
                  </h2>
                  
                  <div className="text-xs uppercase tracking-widest font-bold text-brand-accent mb-4 bg-brand-bg/80 inline-block px-1">
                    Theme: {track.theme}
                  </div>
                  
                  <p className="opacity-90 text-sm flex-1 leading-relaxed mb-8 bg-brand-bg/80 p-2">
                    {track.description}
                  </p>
                  
                  <div className="pt-4 border-t border-brand-ink font-bold text-xs uppercase tracking-widest text-brand-ink flex items-center justify-between group-hover:text-brand-accent transition-colors bg-brand-bg/80 p-2 mt-auto">
                    <span>Explore Level</span>
                    <span className="text-lg leading-none">&rarr;</span>
                  </div>
                </div>
              </motion.div>
            </Link>
          );
        })}
      </div>
    </motion.div>
  );
}
