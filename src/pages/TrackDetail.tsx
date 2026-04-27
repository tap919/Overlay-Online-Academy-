import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { curriculumLevels } from '../data/curriculum';
import { ArrowLeft, PlayCircle, Gamepad2, Users, FileText, CheckCircle2, Globe, Database, Calculator, FlaskConical, Book, Music, PenTool } from 'lucide-react';

const featureIcons = {
  "concept": Book,
  "interactive": Gamepad2,
  "project": PenTool,
  "collab": Users,
  "assessment": CheckCircle2,
  "simulation": FlaskConical,
};

export default function TrackDetail() {
  const { trackId } = useParams();
  const track = curriculumLevels.find(t => t.id === trackId);

  if (!track) return <div className="font-bold uppercase tracking-widest text-center py-20">Level not found</div>;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12 pb-24">
      <Link to="/tracks" className="inline-flex items-center text-xs font-bold uppercase tracking-widest hover:text-brand-accent border-b border-transparent hover:border-brand-accent pb-1 transition-colors relative z-10">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Levels
      </Link>

      <header className="border-b border-brand-line pb-16 relative">
        <div className="w-full h-64 mb-12 border-2 border-brand-ink overflow-hidden relative">
          <img src={track.image} alt={track.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-brand-bg/10 mix-blend-overlay"></div>
        </div>
        <div className="flex gap-2 mb-6">
          <span className="inline-block px-3 py-1 bg-brand-ink text-brand-bg text-[10px] font-bold uppercase tracking-widest shadow-[2px_2px_0px_var(--color-brand-accent)]">
            {track.theme}
          </span>
        </div>
        <h1 className="impact-sub mb-6">{track.title}</h1>
        <p className="text-2xl font-light max-w-3xl opacity-80 leading-relaxed font-serif">
          {track.description}
        </p>
      </header>

      <section className="space-y-8 mt-12">
        <h2 className="text-sm font-bold uppercase tracking-widest text-brand-accent">Level Modules & Quests</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {track.modules.map((module, index) => {
            const Icon = featureIcons[module.type as keyof typeof featureIcons] || FileText;
            
            return (
              <Link key={index} to={`/tracks/${track.id}/modules/${index}`}>
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="brutalist-card p-8 flex items-start gap-6 group cursor-pointer h-full"
                >
                  <div className="w-16 h-16 border-2 border-brand-ink flex items-center justify-center text-brand-ink shrink-0 group-hover:bg-brand-accent group-hover:text-white group-hover:border-brand-accent transition-colors">
                    <Icon className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold uppercase mb-2 group-hover:text-brand-accent transition-colors">{module.title}</h3>
                    <span className="inline-block px-2 py-0.5 border border-brand-ink text-[10px] font-bold uppercase tracking-widest mb-2 bg-brand-bg">{module.type}</span>
                    <p className="opacity-80 text-sm leading-relaxed font-serif">{module.description}</p>
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="border border-brand-ink p-12 mt-16 text-center bg-white shadow-[12px_12px_0px_var(--color-brand-accent)]">
        <h3 className="text-2xl font-black uppercase mb-4 tracking-tight">System Ready</h3>
        <p className="font-serif opacity-80 mb-8 max-w-lg mx-auto">
          Access the full suite of agents, workflows, and interactive simulations for this level.
        </p>
        <button className="brutalist-button-accent">
          Launch Module Server
        </button>
      </section>
    </motion.div>
  );
}
