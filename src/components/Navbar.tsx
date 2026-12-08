'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { TEAM_MEMBERS } from '@/types';
import { Shield, CheckCircle2, User, Swords, KeyRound, LogOut, Lock } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab }: { activeTab: string; setActiveTab: (tab: string) => void }) {
  const { currentMember, loginAs, logout } = useAuth();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [selectedMemberId, setSelectedMemberId] = useState(TEAM_MEMBERS[0].id);
  const [pinInput, setPinInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginAs(selectedMemberId, pinInput)) {
      setShowLoginModal(false);
      setPinInput('');
      setErrorMsg('');
    } else {
      setErrorMsg('PIN errato! Riprova.');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#091428]/95 border-b border-[#C89B3C]/20 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('home')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C89B3C] to-[#0A1428] flex items-center justify-center text-[#C89B3C] font-bold">LE</div>
          <div>
            <div className="font-serif font-bold text-lg text-white">LORE-ESPORTS</div>
            <p className="text-xs text-[#8A9BA8] font-mono">League of Legends Team</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center space-x-1 bg-[#060B14]/60 p-1.5 rounded-xl border border-white/5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium ${
                  isActive ? 'bg-[#C89B3C]/20 text-[#C89B3C] border border-[#C89B3C]/40' : 'text-[#8A9BA8] hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        <div>
          {currentMember ? (
            <div className="flex items-center space-x-3 bg-[#060B14] px-3 py-1.5 rounded-xl border border-white/10">
              <img src={currentMember.avatar} alt={currentMember.name} className="w-7 h-7 rounded-lg object-cover" />
              <div className="text-left">
                <span className="text-xs font-bold text-white block">{currentMember.name}</span>
                <span className="text-[10px] text-[#0AC8B9] font-mono">{currentMember.role}</span>
              </div>
              <button onClick={logout} title="Esci" className="p-1.5 rounded-lg bg-white/5 text-[#8A9BA8] hover:text-red-400">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button onClick={() => setShowLoginModal(true)} className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C89B3C] to-[#b8860b] text-[#060B14] font-bold text-xs shadow-lg">
              <KeyRound className="w-4 h-4" />
              <span>Seleziona Profilo</span>
            </button>
          )}
        </div>
      </div>

      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#091428] border border-[#C89B3C]/40 rounded-2xl p-6 w-full max-w-md shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-[#C89B3C]/10 border border-[#C89B3C]/30 rounded-xl text-[#C89B3C]">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-white">Seleziona Profilo</h3>
                  <p className="text-xs text-[#8A9BA8]">Inserisci il PIN per accedere</p>
                </div>
              </div>
              <button onClick={() => setShowLoginModal(false)} className="text-[#8A9BA8] hover:text-white">✕</button>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="grid grid-cols-2 gap-2">
                {TEAM_MEMBERS.map((m) => (
                  <button
                    type="button"
                    key={m.id}
                    onClick={() => setSelectedMemberId(m.id)}
                    className={`flex items-center space-x-2 p-2.5 rounded-xl border text-left transition-all ${
                      selectedMemberId === m.id ? 'bg-[#C89B3C]/20 border-[#C89B3C] text-white' : 'bg-[#060B14] border-white/5 text-[#8A9BA8]'
                    }`}
                  >
                    <img src={m.avatar} alt={m.name} className="w-6 h-6 rounded-lg object-cover" />
                    <div>
                      <div className="text-xs font-bold">{m.name}</div>
                      <div className="text-[9px] text-[#0AC8B9]">{m.role}</div>
                    </div>
                  </button>
                ))}
              </div>
              <div>
                <label className="block text-xs font-mono text-[#8A9BA8] mb-1">PIN Personale a 4 cifre</label>
                <input
                  type="password"
                  maxLength={4}
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="••••"
                  className="w-full bg-[#060B14] border border-white/10 rounded-xl px-4 py-3 text-white text-center font-mono text-lg tracking-widest focus:outline-none focus:border-[#C89B3C]"
                  autoFocus
                />
              </div>
              {errorMsg && <div className="text-red-400 text-xs text-center font-mono">{errorMsg}</div>}
              <div className="flex space-x-3 pt-2">
                <button type="button" onClick={() => setShowLoginModal(false)} className="flex-1 py-2.5 rounded-xl bg-white/5 text-[#8A9BA8] text-xs hover:bg-white/10">Annulla</button>
                <button type="submit" className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-[#C89B3C] to-[#b8860b] text-[#060B14] font-bold text-xs shadow-lg">Conferma</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </header>
  );
}

  const tabs = [
    { id: 'home', label: 'Command Center', icon: Shield },
    { id: 'calendar', label: 'Calendario Orari', icon: CheckCircle2 },
    { id: 'draft', label: 'Draft & Scrim Simulator', icon: Swords },
    { id: 'roster', label: 'Roster & Coach Hub', icon: User },
  ];
