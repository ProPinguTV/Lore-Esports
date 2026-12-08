'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { TEAM_MEMBERS } from '@/types';
import { ExternalLink, Plus, Sword } from 'lucide-react';

export default function RosterView() {
  const { currentMember, data, addChampionPool, deleteChampionPool } = useAuth();
  const [newChamp, setNewChamp] = useState('');
  const [newTier, setNewTier] = useState<'MAIN' | 'PRACTICE' | 'COUNTER'>('MAIN');

  const handleAddChamp = (memberId: string, e: React.FormEvent) => {
    e.preventDefault();
    if (!newChamp.trim()) return;
    addChampionPool(memberId, newChamp.trim(), newTier);
    setNewChamp('');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="bg-[#091428] border border-[#C89B3C]/30 rounded-3xl p-6 shadow-xl space-y-6">
        <h2 className="font-serif font-bold text-2xl text-white">Lore-Esports Roster & Champion Pool Matrix</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM_MEMBERS.map(m => {
            const [summoner, tag] = m.riotId.split('#');
            const opggUrl = `https://www.op.gg/summoners/euw/${encodeURIComponent(summoner)}-${encodeURIComponent(tag)}`;
            const memberPools = (data.championPools || []).filter(c => c.memberId === m.id);
            const isMe = currentMember?.id === m.id || currentMember?.role === 'COACH';

            return (
              <div key={m.id} className="bg-[#060B14] border border-white/10 rounded-2xl p-5 space-y-4 shadow-lg flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <img src={m.avatar} alt={m.name} className="w-14 h-14 rounded-xl object-cover border-2 border-[#C89B3C]/50" />
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="font-serif font-bold text-lg text-white">{m.name}</h3>
                        <span className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold ${
                          m.role === 'COACH' ? 'bg-[#C89B3C]/20 text-[#C89B3C]' : 'bg-[#0AC8B9]/20 text-[#0AC8B9]'
                        }`}>{m.role}</span>
                      </div>
                      <p className="text-xs text-[#8A9BA8] font-mono">{m.riotId}</p>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-white/5">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#8A9BA8] flex items-center justify-between">
                      <span>Champion Pool Matrix</span>
                      <Sword className="w-3 h-3 text-[#C89B3C]" />
                    </div>

                    <div className="space-y-1.5 text-xs font-mono">
                      {['MAIN', 'PRACTICE', 'COUNTER'].map((tierType) => {
                        const tierChamps = memberPools.filter(p => p.tier === tierType);
                        if (tierChamps.length === 0 && !isMe) return null;
                        return (
                          <div key={tierType} className="p-2 rounded-xl bg-white/5 space-y-1">
                            <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase ${
                              tierType === 'MAIN' ? 'bg-emerald-500/20 text-emerald-400' :
                              tierType === 'PRACTICE' ? 'bg-amber-500/20 text-amber-400' :
                              'bg-purple-500/20 text-purple-400'
                            }`}>
                              {tierType === 'MAIN' ? '★ Main / Comfort' : tierType === 'PRACTICE' ? '⚡ In Allenamento' : '🛡️ Counter'}
                            </span>
                            <div className="flex flex-wrap gap-1 pt-1">
                              {tierChamps.map(p => (
                                <span key={p.championName} className="inline-flex items-center space-x-1 px-2 py-0.5 rounded bg-black/40 border border-white/10 text-white text-[11px]">
                                  <span>{p.championName}</span>
                                  {isMe && (
                                    <button
                                      onClick={() => deleteChampionPool(m.id, p.championName)}
                                      className="text-red-400 hover:text-red-300 ml-1 font-bold text-xs"
                                    >
                                      ×
                                    </button>
                                  )}
                                </span>
                              ))}
                              {tierChamps.length === 0 && <span className="text-[10px] text-[#8A9BA8] italic">Nessun champ</span>}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    {isMe && (
                      <form onSubmit={(e) => handleAddChamp(m.id, e)} className="pt-2 flex items-center space-x-1">
                        <input
                          type="text"
                          value={newChamp}
                          onChange={(e) => setNewChamp(e.target.value)}
                          placeholder="Nuovo champ..."
                          className="w-full bg-[#091428] border border-white/10 rounded-lg px-2 py-1 text-xs text-white focus:outline-none focus:border-[#C89B3C]"
                        />
                        <select
                          value={newTier}
                          onChange={(e) => setNewTier(e.target.value as any)}
                          className="bg-[#091428] border border-white/10 rounded-lg px-2 py-1 text-[10px] text-white focus:outline-none"
                        >
                          <option value="MAIN">Main</option>
                          <option value="PRACTICE">Allenam.</option>
                          <option value="COUNTER">Counter</option>
                        </select>
                        <button type="submit" className="p-1.5 rounded-lg bg-[#C89B3C] text-[#060B14] font-bold">
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </form>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-white/5">
                  <a href={opggUrl} target="_blank" rel="noreferrer" className="w-full py-2 rounded-xl bg-white/5 text-center text-xs font-medium text-[#8A9BA8] hover:text-white flex items-center justify-center space-x-1">
                    <span>Apri OP.GG Ufficiale</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
