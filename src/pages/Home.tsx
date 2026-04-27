import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Compass, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useGame } from '../context/GameContext';

export default function Home() {
  const { rank, nextRank, rankProgress, completedModules, xp } = useGame();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12 pb-12"
    >
      {/* Hero Section */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">
        <div className="md:col-span-8 lg:col-span-9">
          <h1 className="impact-text text-4xl sm:text-6xl md:text-7xl lg:text-[110px] leading-[0.85]">
            The Master<br />
            <span className="text-brand-accent">Blueprint</span>
          </h1>
          <p className="mt-8 text-xl max-w-2xl font-light leading-relaxed opacity-80 font-serif border-l-4 border-brand-accent pl-6">
            Own your infrastructure. Master automation, system design, and optimization to build generational wealth and total independence. 
            The machine works for you now.
          </p>
          <div className="mt-8 flex gap-4">
             <Link to="/tracks" className="brutalist-button px-8 py-3 bg-brand-accent text-white border-brand-accent hover:bg-brand-ink">
               Start Learning
             </Link>
             <Link to="/timeline" className="brutalist-button px-8 py-3 bg-transparent border-brand-ink hover:bg-stone-100">
               View Missions
             </Link>
          </div>
        </div>
        <div className="md:col-span-4 lg:col-span-3 flex flex-col justify-end">
          <Link to="/profile" className="brutalist-card p-6 block group">
             <div className="flex justify-between items-end mb-4 border-b border-brand-line pb-4">
               <div>
                 <div className="text-[10px] uppercase font-bold tracking-widest opacity-60 mb-1">Current Status</div>
                 <div className="font-black text-xl uppercase tracking-widest text-brand-accent">{rank}</div>
               </div>
               <div className="font-serif text-2xl group-hover:scale-110 transition-transform">{xp} XP</div>
             </div>
             <div>
               <div className="flex justify-between text-[10px] uppercase font-bold tracking-widest mb-2 opacity-60">
                 <span>Level Progress</span>
                 <span>{Math.floor(rankProgress)}% to {nextRank}</span>
               </div>
               <div className="w-full h-2 bg-brand-bg border border-brand-ink overflow-hidden">
                 <div className="h-full bg-brand-accent pr-transition" style={{ width: `${rankProgress}%` }} />
               </div>
             </div>
             <div className="mt-4 text-[10px] font-bold uppercase tracking-widest text-center border border-brand-ink py-2 hover:bg-brand-ink hover:text-white transition-colors">
               View Full Profile
             </div>
          </Link>
        </div>
      </div>

      {/* Main Content Area: Pathways */}
      <h2 className="impact-sub text-3xl mb-4">Jump In</h2>
      <div className="border border-brand-line relative">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
          {/* Level 1 */}
          <Link to="/tracks" className="p-8 border-b md:border-b-0 md:border-r border-brand-line flex flex-col justify-between hover:bg-white transition-colors group">
            <div>
              <div className="text-6xl font-light font-serif opacity-20 mb-6 group-hover:text-brand-accent transition-colors">01</div>
              <h3 className="text-2xl font-bold uppercase mb-2">Life<br/>Foundations</h3>
              <p className="text-sm opacity-60 mb-6">Build a strong base in financial literacy, emotional intelligence, and time management.</p>
            </div>
            <div className="flex flex-wrap gap-2 pt-8">
              <span className="discipline-tag">Literacy</span>
              <span className="discipline-tag">Habits</span>
            </div>
          </Link>
          
          {/* Level 2 */}
          <Link to="/tracks" className="p-8 border-b md:border-b-0 md:border-r border-brand-line flex flex-col justify-between hover:bg-white transition-colors group">
            <div>
              <div className="text-6xl font-light font-serif opacity-20 mb-6 group-hover:text-brand-accent transition-colors">02</div>
              <h3 className="text-2xl font-bold uppercase mb-2">Systems<br/>& Tech</h3>
              <p className="text-sm opacity-60 mb-6">Leverage AI, tools, and automation to scale your operations and gain back your time.</p>
            </div>
            <div className="flex flex-wrap gap-2 pt-8">
              <span className="discipline-tag">Tech</span>
              <span className="discipline-tag">Leverage</span>
            </div>
          </Link>

          {/* Level 3 */}
          <Link to="/tracks" className="p-8 flex flex-col justify-between bg-white border border-brand-ink shadow-[8px_8px_0px_var(--color-brand-accent)] relative z-10 hover:-translate-x-1 hover:-translate-y-1 transition-transform group">
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="text-6xl font-light font-serif text-brand-accent">03</div>
                <div className="bg-brand-accent text-white text-[10px] px-2 py-1 uppercase font-bold tracking-widest border border-brand-accent">Featured</div>
              </div>
              <h3 className="text-2xl font-bold uppercase mb-2">Health &<br/>Wealth</h3>
              <p className="text-sm opacity-60 mb-6">Learn to optimize your biology, eat clean, and build generational wealth.</p>
            </div>
            <div className="flex flex-wrap gap-2 pt-8">
              <span className="discipline-tag">Nutrition</span>
              <span className="discipline-tag">Focus</span>
            </div>
          </Link>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-end gap-8 pt-16 border-t border-brand-line mt-12">
         <Link to="/tracks" className="max-w-md w-full hover:opacity-80 transition-opacity">
          <span className="text-[10px] uppercase font-bold tracking-widest block mb-4 opacity-60">Ready to execute?</span>
          <div className="flex gap-4 items-center">
             <div className="w-16 h-16 bg-white border border-brand-ink flex items-center justify-center text-4xl font-serif text-brand-accent shadow-[4px_4px_0px_var(--color-brand-ink)] shrink-0">C</div>
             <div>
               <h4 className="font-bold text-sm uppercase">View All Courses</h4>
               <p className="text-xs opacity-60 mt-1 uppercase tracking-wider font-semibold">Unlock your learning pathways</p>
             </div>
          </div>
        </Link>
        <div className="flex gap-12 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 border-brand-line pt-8 md:pt-0">
          <div className="text-right">
            <span className="text-[10px] uppercase font-bold opacity-60 block mb-1">Missions Complete</span>
            <span className="text-4xl md:text-5xl font-black font-serif">{completedModules.length}</span>
          </div>
          <div className="text-right">
            <span className="text-[10px] uppercase font-bold opacity-60 block mb-1">Current Status</span>
            <span className="text-4xl md:text-5xl font-black uppercase text-brand-accent tracking-tighter">{rank.toUpperCase()}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
