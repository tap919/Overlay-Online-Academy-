import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Sidebar } from './components/layout/Sidebar';
import { GameProvider } from './context/GameContext';
import Home from './pages/Home';
import Tracks from './pages/Tracks';
import TrackDetail from './pages/TrackDetail';
import ModuleDetail from './pages/ModuleDetail';
import Timeline from './pages/Timeline';
import About from './pages/About';
import Profile from './pages/Profile';
import { Toaster } from 'sonner';

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-brand-bg text-brand-ink font-sans">
      <Sidebar />
      <main className="flex-1 ml-64 p-8 overflow-y-auto">
        <div className="max-w-[1024px] mx-auto">
          {children}
        </div>
      </main>
      <Toaster position="bottom-right" toastOptions={{ className: 'brutalist-card border-brand-ink rounded-none bg-white font-sans', style: { borderRadius: 0 } }} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <GameProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tracks" element={<Tracks />} />
            <Route path="/tracks/:trackId" element={<TrackDetail />} />
            <Route path="/tracks/:trackId/modules/:moduleId" element={<ModuleDetail />} />
            <Route path="/timeline" element={<Timeline />} />
            <Route path="/about" element={<About />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </Layout>
      </GameProvider>
    </BrowserRouter>
  );
}
