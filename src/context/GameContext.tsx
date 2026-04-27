import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { toast } from 'sonner';

export type Badge = {
  id: string;
  name: string;
  description: string;
  icon: string;
};

export type LeaderboardEntry = {
  id: string;
  name: string;
  xp: number;
  rank: string;
  isCurrentUser?: boolean;
};

const RANKS = [
  { name: 'Noob', minXP: 0 },
  { name: 'Prompt Wizard', minXP: 500 },
  { name: 'Automation Architect', minXP: 1000 },
  { name: 'Agent Wrangler', minXP: 2500 },
  { name: 'Market Whisperer', minXP: 5000 },
  { name: 'Business Cyborg', minXP: 10000 }
];

type GameContextType = {
  xp: number;
  rank: string;
  nextRank: string;
  nextRankXP: number;
  rankProgress: number;
  badges: Badge[];
  completedModules: string[];
  addXP: (amount: number) => void;
  awardBadge: (badge: Badge) => void;
  markModuleComplete: (moduleId: string) => void;
  leaderboard: LeaderboardEntry[];
  resetProgress: () => void;
};

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [xp, setXp] = useState<number>(() => {
    const saved = localStorage.getItem('agentMastery_xp');
    return saved ? parseInt(saved, 10) : 0;
  });
  
  const [badges, setBadges] = useState<Badge[]>(() => {
    const saved = localStorage.getItem('agentMastery_badges');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [completedModules, setCompletedModules] = useState<string[]>(() => {
    const saved = localStorage.getItem('agentMastery_completed');
    return saved ? JSON.parse(saved) : [];
  });

  const currentRankIndex = RANKS.reduce((acc, r, i) => (xp >= r.minXP ? i : acc), 0);
  const currentRank = RANKS[currentRankIndex]?.name || 'Noob';
  const isMaxRank = currentRankIndex === RANKS.length - 1;
  const prevRank = useRef(currentRank);
  
  const nextRank = isMaxRank ? 'Max Rank' : RANKS[currentRankIndex + 1].name;
  const nextRankXP = isMaxRank ? xp : RANKS[currentRankIndex + 1].minXP;
  
  const currentRankXP = RANKS[currentRankIndex]?.minXP || 0;
  const tierTotalXP = nextRankXP - currentRankXP;
  const xpInTier = xp - currentRankXP;
  const rankProgress = isMaxRank ? 100 : Math.min((xpInTier / tierTotalXP) * 100, 100);

  useEffect(() => {
    localStorage.setItem('agentMastery_xp', xp.toString());
    
    // Check for level up
    if (prevRank.current !== currentRank) {
      if (RANKS.findIndex(r => r.name === currentRank) > RANKS.findIndex(r => r.name === prevRank.current)) {
        toast(`Level Up: ${currentRank}`, {
          description: 'You have achieved a new status identity.',
          icon: '🚀'
        });
      }
      prevRank.current = currentRank;
    }
  }, [xp, currentRank]);

  useEffect(() => {
    localStorage.setItem('agentMastery_badges', JSON.stringify(badges));
  }, [badges]);

  useEffect(() => {
    localStorage.setItem('agentMastery_completed', JSON.stringify(completedModules));
  }, [completedModules]);


  const addXP = (amount: number) => setXp(prev => prev + amount);
  
  const awardBadge = (badge: Badge) => {
    setBadges(prev => {
      if (!prev.find(b => b.id === badge.id)) {
        toast(`New Badge: ${badge.name}`, {
          description: badge.description,
          icon: badge.icon
        });
        return [...prev, badge];
      }
      return prev;
    });
  };

  const markModuleComplete = (moduleId: string) => {
    setCompletedModules(prev => {
      if (!prev.includes(moduleId)) {
        return [...prev, moduleId];
      }
      return prev;
    });
  };

  const resetProgress = () => {
    setXp(0);
    setBadges([]);
    setCompletedModules([]);
    localStorage.removeItem('agentMastery_xp');
    localStorage.removeItem('agentMastery_badges');
    localStorage.removeItem('agentMastery_completed');
    toast('Progress Reset', {
      description: 'Your identity data has been wiped.',
      icon: '🗑️'
    });
  };

  const mockLeaderboard: LeaderboardEntry[] = [
    { id: 'u1', name: 'Marcus G.', xp: 8450, rank: 'Market Whisperer' },
    { id: 'u2', name: 'Sarah T.', xp: 6900, rank: 'Market Whisperer' },
    { id: 'u3', name: 'You', xp: xp, rank: currentRank, isCurrentUser: true },
    { id: 'u4', name: 'David J.', xp: 1950, rank: 'Automation Architect' },
    { id: 'u5', name: 'Aisha K.', xp: 450, rank: 'Noob' },
  ].sort((a, b) => b.xp - a.xp);

  return (
    <GameContext.Provider value={{
      xp,
      rank: currentRank,
      nextRank,
      nextRankXP,
      rankProgress,
      badges,
      completedModules,
      addXP,
      awardBadge,
      markModuleComplete,
      leaderboard: mockLeaderboard,
      resetProgress
    }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
