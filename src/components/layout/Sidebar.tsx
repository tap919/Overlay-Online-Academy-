import React from 'react';
import { NavLink } from 'react-router-dom';
import { BookOpen, Map, Clock, FolderOpen, Users, Info, Settings, Layout, GraduationCap, Trophy, Bot, Route } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';
import { useGame } from '../../context/GameContext';

const navItems = [
  { icon: Layout, label: 'Dashboard', path: '/' },
  { icon: Route, label: 'Courses', path: '/tracks' },
  { icon: Clock, label: 'Missions', path: '/timeline' },
  { icon: Trophy, label: 'My Progress', path: '/profile' },
];

export function Sidebar() {
  const { xp, rank } = useGame();

  return (
    <aside className="fixed inset-y-0 left-0 w-64 bg-brand-bg border-r border-brand-line text-brand-ink flex flex-col z-20 overflow-hidden">
      <div className="p-8 border-b border-brand-line flex items-center gap-4">
        <div className="w-12 h-12 bg-brand-ink flex items-center justify-center text-brand-bg shadow-[4px_4px_0px_var(--color-brand-accent)] text-xl">
          <Bot className="w-6 h-6" />
        </div>
        <h1 className="text-lg font-bold uppercase tracking-widest whitespace-pre-line leading-none">The Master<br/><span className="text-brand-accent">Blueprint</span></h1>
      </div>

      {/* Mini Profile Display */}
      <div className="p-6 border-b border-brand-line bg-amber-50/30">
         <span className="text-[10px] font-bold uppercase tracking-widest text-brand-accent block mb-1">Current Status</span>
         <div className="font-bold text-sm uppercase tracking-widest mb-1">{rank}</div>
         <div className="font-serif text-lg opacity-80">{xp} <span className="text-[10px] font-sans font-bold uppercase tracking-widest">XP</span></div>
      </div>

      <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-4 py-3 border transition-all text-xs font-bold uppercase tracking-widest',
                isActive
                  ? 'border-brand-ink bg-brand-ink text-brand-bg shadow-[4px_4px_0px_var(--color-brand-accent)] translate-x-[-2px] translate-y-[-2px]'
                  : 'border-transparent text-brand-ink hover:border-brand-line hover:bg-white'
              )
            }
          >
            {({ isActive }) => (
              <>
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {item.label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-8 border-t border-brand-line">
        <div className="text-[10px] font-bold uppercase tracking-widest opacity-60 leading-relaxed">
          Generational Wealth<br/>Edition
        </div>
      </div>
    </aside>
  );
}
