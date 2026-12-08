'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { TEAM_MEMBERS } from '@/types';
import { Trophy, Users, Sparkles, BookOpen, Calendar } from 'lucide-react';

export default function HomeView({ setActiveTab }: { setActiveTab: (tab: string) => void }) {
  const { currentMember, data, updateSessionRsvp } = useAuth();
  const nextSession = data.sessions?.[0];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#091428] via-[#0d1b33] to-[#060B14] border border-[#C89B3C]/30 p-8 shadow-2xl">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-2 space-y-4">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#C89B3C]/15 border border-[#C89B3C]/40 text-[#C89B3C] text-xs font-mono uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Lore-Esports Competitive Hub</span>
            </div>
            <h1 className="font-serif font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-wide leading-tight">
              Road to <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C89B3C] to-[#0AC8B9]">Masters & Clash</span>
            </h1>
            <p className="text-[#8A9BA8] text-sm sm:text-base max-w-xl">
              Quartier generale di Lore-Esports. Organizza gli orari di squadra con il coach <strong className="text-white">MaxBonanza</strong>.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button onClick={() => setActiveTab('calendar')} className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#C89B3C] to-[#b8860b] text-[#060B14] font-bold text-sm shadow-lg shadow-[#C89B3C]/20 hover:opacity-95">
                <Calendar className="w-4 h-4" />
                <span>Gestisci Orari & Heatmap</span>
              </button>
              <button onClick={() => setActiveTab('roster')} className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-medium text-sm hover:bg-white/10">
                <Users className="w-4 h-4 text-[#0AC8B9]" />
                <span>Roster & Champion Pool</span>
              </button>
            </div>
          </div>

          <div className="bg-[#060B14]/70 border border-white/10 rounded-2xl p-5 backdrop-blur-md">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/5">
              <span className="text-xs font-mono uppercase text-[#8A9BA8]">Lineup Attiva (6)</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-mono">ONLINE</span>
            </div>
            <div className="space-y-2">
              {TEAM_MEMBERS.map(m => (
                <div key={m.id} className="flex items-center justify-between p-2 rounded-xl bg-white/5 border border-white/5">
                  <div className="flex items-center space-x-2.5">
                    <img src={m.avatar} alt={m.name} className="w-7 h-7 rounded-lg object-cover" />
                    <div>
                      <div className="text-xs font-bold text-white">{m.name}</div>
                      <div className="text-[10px] text-[#8A9BA8] font-mono">{m.riotId}</div>
                    </div>
                  </div>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${m.role === 'COACH' ? 'bg-[#C89B3C]/20 text-[#C89B3C]' : 'bg-[#0AC8B9]/15 text-[#0AC8B9]'}`}>{m.role}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
