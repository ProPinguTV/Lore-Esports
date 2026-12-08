'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import HomeView from '@/components/HomeView';
import CalendarView from '@/components/CalendarView';
import RosterView from '@/components/RosterView';
import DraftSimulatorView from '@/components/DraftSimulatorView';

export default function Page() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="min-h-screen bg-[#060B14] text-[#E0E6ED] flex flex-col">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'home' && <HomeView setActiveTab={setActiveTab} />}
        {activeTab === 'calendar' && <CalendarView />}
        {activeTab === 'draft' && <DraftSimulatorView />}
        {activeTab === 'roster' && <RosterView />}
      </main>

      <footer className="border-t border-white/5 py-6 text-center text-xs text-[#8A9BA8] font-mono">
        Lore-Esports Team Hub • Built with Next.js & Tailwind for League of Legends Competitors
      </footer>
    </div>
  );
}
