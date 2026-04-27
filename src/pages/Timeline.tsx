import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { curriculumLevels } from '../data/curriculum';
import { Clock, ArrowRight } from 'lucide-react';

export default function Timeline() {
  // Map levels into a sequence of events
  const timelineEvents = curriculumLevels.flatMap((level, levelIndex) => 
    level.modules.map((module, moduleIndex) => ({
      ...module,
      id: `${level.id}-${moduleIndex}`,
      levelId: level.id,
      levelTitle: level.title,
      step: `Level ${levelIndex + 1} • Module ${moduleIndex + 1}`
    }))
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12 pb-24">
      <header className="border-b border-brand-line pb-12 mt-4 relative">
        <div className="w-24 h-4 bg-brand-ink mb-8" />
        <div className="flex justify-between items-end">
          <div>
            <h1 className="impact-sub mb-6">Missions</h1>
            <p className="text-2xl font-light max-w-3xl opacity-80 leading-relaxed font-serif">A sequential operations guide from basics to launching your autonomous empire.</p>
          </div>
          <Clock className="w-24 h-24 text-brand-line hidden md:block" />
        </div>
      </header>

      <div className="relative mt-16 max-w-4xl mx-auto">
        {/* Center line */}
        <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-brand-line transform md:-translate-x-1/2" />

        <div className="space-y-24">
          {timelineEvents.map((item, index) => {
            const isLeft = index % 2 === 0;
            return (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`relative flex flex-col md:flex-row ${isLeft ? 'md:flex-row-reverse' : ''} items-center w-full`}
              >
                {/* Center Node */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-brand-bg border-2 border-brand-ink rounded-full transform -translate-x-[7px] md:-translate-x-1/2 z-10 
                  group-hover:bg-brand-accent transition-colors shadow-[2px_2px_0px_var(--color-brand-ink)]" />

                {/* Spacer for alternating sides */}
                <div className="hidden md:block w-1/2" />

                {/* Content Card */}
                <div className={`w-full md:w-1/2 pl-8 md:pl-0 ${isLeft ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'}`}>
                  <Link to={`/tracks/${item.levelId}`} className="block group">
                    <div className="brutalist-card p-8 bg-white relative overflow-hidden">
                      <div className={`absolute top-0 w-2 h-full bg-brand-ink ${isLeft ? 'right-0 hidden md:block' : 'left-0 hidden md:block'}`} />
                      <div className="absolute top-0 left-0 w-2 h-full bg-brand-ink md:hidden" />
                      
                      <div className={`text-[10px] uppercase font-bold tracking-widest text-brand-accent mb-4 block`}>
                        {item.step}
                      </div>

                      <h3 className="text-2xl font-black uppercase mb-4 leading-tight group-hover:text-brand-accent transition-colors">{item.title}</h3>
                      <p className="font-serif opacity-80 text-sm leading-relaxed mb-6">{item.description}</p>

                      <div className={`flex flex-wrap gap-2 ${isLeft ? 'md:justify-end' : 'justify-start'}`}>
                        <span className="discipline-tag">{item.type}</span>
                      </div>

                      <div className={`mt-6 pt-4 border-t border-brand-line text-[10px] font-bold uppercase tracking-widest flex items-center ${isLeft ? 'md:justify-end' : ''}`}>
                         Execute <ArrowRight className={`w-3 h-3 ml-2 group-hover:translate-x-1 transition-transform`} />
                      </div>
                    </div>
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
