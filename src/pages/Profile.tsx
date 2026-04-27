import React from 'react';
import { motion } from 'motion/react';
import { useGame } from '../context/GameContext';
import { Trophy, Star, Medal, Target, Lock, RotateCcw } from 'lucide-react';

export default function Profile() {
  const { xp, rank, nextRank, nextRankXP, rankProgress, badges, leaderboard, completedModules, resetProgress } = useGame();


  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12 pb-24">
      <header className="border-b border-brand-line pb-12 mt-4 relative">
        <div className="w-24 h-4 bg-brand-ink mb-8" />
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <h1 className="impact-sub mb-4">My<br />Stats</h1>
            <p className="text-2xl font-light max-w-3xl opacity-80 leading-relaxed font-serif">Track your power level, network standing, and completed courses.</p>
            <button 
              onClick={() => {
                if (window.confirm("Are you sure you want to reset all your progress? This will delete all XP, badges, and completed missions.")) {
                  resetProgress();
                }
              }}
              className="mt-6 flex items-center text-xs font-bold uppercase tracking-widest text-red-600 hover:text-red-800 transition-colors bg-red-50 px-4 py-2 border border-red-200"
            >
              <RotateCcw className="w-4 h-4 mr-2" /> Hard Reset Progress
            </button>
          </div>
          <div className="brutalist-card p-6 bg-brand-ink text-brand-bg md:w-64 shrink-0 text-right">
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-60 block mb-2 text-white">Current Status</span>
            <div className="text-3xl font-black uppercase tracking-widest text-brand-accent mb-1">{rank}</div>
            <div className="font-serif italic opacity-80">{xp} / {nextRankXP} XP</div>
          </div>
        </div>
      </header>

      {/* Progress Section */}
      <section className="brutalist-card p-8 bg-white">
        <div className="flex justify-between items-end mb-4">
          <h2 className="text-xl font-bold uppercase tracking-widest">Rank Progression</h2>
          <span className="text-xs font-bold uppercase tracking-widest opacity-60 text-brand-accent">Next: {nextRank}</span>
        </div>
        <div className="w-full h-8 border border-brand-ink overflow-hidden bg-brand-bg relative">
          <motion.div 
            initial={{ width: 0 }} 
            animate={{ width: `${rankProgress}%` }} 
            transition={{ duration: 1, ease: 'easeOut' }}
            className="h-full bg-brand-accent"
          />
          <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold uppercase tracking-widest mix-blend-difference text-white">
             {Math.floor(rankProgress)}% to {nextRank}
          </div>
        </div>
        <div className="grid grid-cols-2 mt-8 border-t border-brand-line pt-8">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-60 block mb-2">Modules Competed</span>
            <span className="font-serif text-5xl font-light">{completedModules.length}</span>
          </div>
          <div>
             <span className="text-[10px] font-bold uppercase tracking-widest opacity-60 block mb-2">Total XP Earned</span>
             <span className="font-serif text-5xl font-light text-brand-accent">{xp}</span>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Badges */}
        <section className="space-y-6">
          <h2 className="text-xl font-bold uppercase tracking-widest border-b border-brand-ink pb-4">Earned Badges</h2>
          <div className="grid grid-cols-2 gap-6">
            {badges.map(badge => (
              <div key={badge.id} className="brutalist-card p-6 flex flex-col items-center text-center group">
                <div className="w-16 h-16 border-2 border-brand-ink rounded-full flex items-center justify-center text-3xl mb-4 bg-brand-bg group-hover:bg-brand-accent transition-colors shadow-[4px_4px_0px_var(--color-brand-ink)]">
                  {badge.icon}
                </div>
                <h3 className="font-bold uppercase tracking-widest text-sm mb-2">{badge.name}</h3>
                <p className="text-xs font-serif opacity-80">{badge.description}</p>
              </div>
            ))}
            <div className="brutalist-card p-6 flex flex-col items-center text-center opacity-40 border-dashed">
              <div className="w-16 h-16 border-2 border-brand-ink rounded-full flex items-center justify-center text-3xl mb-4 bg-brand-bg">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="font-bold uppercase tracking-widest text-sm mb-2">???</h3>
              <p className="text-xs font-serif">Complete more modules to unlock.</p>
            </div>
          </div>
        </section>

        {/* Leaderboard */}
        <section className="space-y-6">
          <h2 className="text-xl font-bold uppercase tracking-widest border-b border-brand-ink pb-4 flex items-center gap-2">
            <Trophy className="w-6 h-6" /> Leaderboard
          </h2>
          <div className="brutalist-card p-0 overflow-hidden bg-white">
            <div className="grid grid-cols-[1fr_2fr_1fr] p-4 border-b border-brand-line bg-brand-ink text-brand-bg text-[10px] font-bold uppercase tracking-widest">
              <div>Rank</div>
              <div>User</div>
              <div className="text-right">Total XP</div>
            </div>
            {leaderboard.map((entry, index) => (
              <div 
                key={entry.id} 
                className={`grid grid-cols-[1fr_2fr_1fr] p-4 md:p-6 border-b border-brand-line last:border-b-0 items-center ${entry.isCurrentUser ? 'bg-amber-50 relative' : ''}`}
              >
                {entry.isCurrentUser && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-accent" />
                )}
                <div className="font-serif text-2xl font-light opacity-60">
                   0{index + 1}
                </div>
                <div>
                   <div className="font-bold uppercase tracking-widest text-sm">{entry.name}</div>
                   <div className="text-[10px] uppercase font-bold tracking-widest text-brand-accent mt-1">{entry.rank}</div>
                </div>
                <div className="text-right font-serif text-xl">
                   {entry.xp}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </motion.div>
  );
}
