'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { TEAM_MEMBERS } from '@/types';
import { Swords, Trash2, Shield, Zap } from 'lucide-react';

const ROLES = ['TOP', 'JUNGLE', 'MID', 'ADC', 'SUPPORT'];

export default function DraftSimulatorView() {
  const { data, addDraft, deleteDraft } = useAuth();
  
  const [opponent, setOpponent] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [result, setResult] = useState<'WIN' | 'LOSS' | 'PLANNED'>('PLANNED');
  const [notes, setNotes] = useState('');
  const [blueBans, setBlueBans] = useState<string[]>(['', '', '', '', '']);
  const [redBans, setRedBans] = useState<string[]>(['', '', '', '', '']);

  const emptyPicks = () => ROLES.map(role => ({ role, champion: '' }));
  const [ourPicks, setOurPicks] = useState(emptyPicks());
  const [enemyPicks, setEnemyPicks] = useState(emptyPicks());

  const handleSaveDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!opponent.trim()) return;

    addDraft({
      id: 'draft-' + Date.now(),
      opponent,
      date,
      blueTeamBans: blueBans.filter(b => b.trim() !== ''),
      redTeamBans: redBans.filter(b => b.trim() !== ''),
      ourPicks: ourPicks.filter(p => p.champion.trim() !== ''),
      enemyPicks: enemyPicks.filter(p => p.champion.trim() !== ''),
      notes,
      result
    });

    setOpponent(''); setNotes('');
    setBlueBans(['', '', '', '', '']); setRedBans(['', '', '', '', '']);
    setOurPicks(emptyPicks()); setEnemyPicks(emptyPicks());
  };

  const savedDrafts = data.drafts || [];
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="bg-[#091428] border border-[#C89B3C]/30 rounded-3xl p-6 shadow-xl flex items-center space-x-3">
        <div className="p-3 bg-[#C89B3C]/10 border border-[#C89B3C]/30 rounded-2xl text-[#C89B3C]"><Swords className="w-7 h-7" /></div>
        <div>
          <h2 className="font-serif font-bold text-2xl text-white">Draft & Scrim Simulator</h2>
          <p className="text-xs text-[#8A9BA8]">Prepara i ban, assegna i campioni e salva le strategie di team</p>
        </div>
      </div>

      <div className="bg-[#091428] border border-white/10 rounded-3xl p-6 shadow-xl space-y-6">
        <h3 className="font-serif font-bold text-lg text-[#C89B3C] border-b border-white/5 pb-3">Crea Nuova Simulazione Draft</h3>
        <form onSubmit={handleSaveDraft} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input type="text" required value={opponent} onChange={(e) => setOpponent(e.target.value)} placeholder="Avversario (es. Fnatic Academy)" className="bg-[#060B14] border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm" />
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="bg-[#060B14] border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm" />
            <select value={result} onChange={(e) => setResult(e.target.value as any)} className="bg-[#060B14] border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm">
              <option value="PLANNED">Simulazione / In Programma</option>
              <option value="WIN">Vittoria (WIN)</option>
              <option value="LOSS">Sconfitta (LOSS)</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#060B14] border border-white/10 rounded-2xl p-4 space-y-3">
              <span className="text-xs font-mono text-[#0AC8B9] font-bold">Our Bans (Blue Side)</span>
              <div className="grid grid-cols-3 gap-2">
                {blueBans.map((b, i) => (
                  <input key={i} type="text" value={b} onChange={(e) => { const n = [...blueBans]; n[i] = e.target.value; setBlueBans(n); }} placeholder={`Ban #${i+1}`} className="bg-[#091428] border border-white/10 rounded-xl px-3 py-2 text-xs text-white text-center" />
                ))}
              </div>
            </div>
            <div className="bg-[#060B14] border border-white/10 rounded-2xl p-4 space-y-3">
              <span className="text-xs font-mono text-red-400 font-bold">Enemy Bans (Red Side)</span>
              <div className="grid grid-cols-3 gap-2">
                {redBans.map((b, i) => (
                  <input key={i} type="text" value={b} onChange={(e) => { const n = [...redBans]; n[i] = e.target.value; setRedBans(n); }} placeholder={`Ban #${i+1}`} className="bg-[#091428] border border-white/10 rounded-xl px-3 py-2 text-xs text-white text-center" />
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#060B14] border border-[#0AC8B9]/30 rounded-2xl p-5 space-y-3">
              <span className="text-xs font-mono text-[#0AC8B9] font-bold flex items-center space-x-1"><Shield className="w-4 h-4" /><span>Lore-Esports Picks (Blue)</span></span>
              {ourPicks.map((p, i) => {
                const m = TEAM_MEMBERS.find(tm => tm.role === p.role);
                return (
                  <div key={p.role} className="flex items-center space-x-2 bg-white/5 p-2 rounded-xl">
                    <span className="w-16 text-xs font-mono text-[#8A9BA8] font-bold">{p.role}</span>
                    {m && <span className="w-24 text-[11px] text-[#C89B3C] truncate">({m.name})</span>}
                    <input type="text" value={p.champion} onChange={(e) => { const n = [...ourPicks]; n[i].champion = e.target.value; setOurPicks(n); }} placeholder="Campione..." className="flex-1 bg-[#091428] border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white" />
                  </div>
                );
              })}
            </div>
            <div className="bg-[#060B14] border border-red-500/30 rounded-2xl p-5 space-y-3">
              <span className="text-xs font-mono text-red-400 font-bold flex items-center space-x-1"><Zap className="w-4 h-4" /><span>Enemy Picks (Red)</span></span>
              {enemyPicks.map((p, i) => (
                <div key={p.role} className="flex items-center space-x-2 bg-white/5 p-2 rounded-xl">
                  <span className="w-16 text-xs font-mono text-[#8A9BA8] font-bold">{p.role}</span>
                  <input type="text" value={p.champion} onChange={(e) => { const n = [...enemyPicks]; n[i].champion = e.target.value; setEnemyPicks(n); }} placeholder="Campione nemico..." className="flex-1 bg-[#091428] border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white" />
                </div>
              ))}
            </div>
          </div>

          <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Note tattiche / Win Condition..." className="w-full bg-[#060B14] border border-white/10 rounded-xl px-4 py-3 text-white text-sm" />
          <button type="submit" className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#C89B3C] to-[#b8860b] text-[#060B14] font-bold text-sm">Salva Draft nell&apos;Archivio</button>
        </form>
      </div>
      <div className="bg-[#091428] border border-white/10 rounded-3xl p-6 shadow-xl space-y-6">
        <h3 className="font-serif font-bold text-lg text-white">Archivio Draft &amp; Scrim Salvate ({savedDrafts.length})</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {savedDrafts.map((draft) => (
            <div key={draft.id} className="bg-[#060B14] border border-white/10 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/5">
                <div>
                  <div className="flex items-center space-x-2">
                    <h4 className="font-serif font-bold text-base text-white">{draft.opponent}</h4>
                    <span className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold ${
                      draft.result === 'WIN' ? 'bg-emerald-500/20 text-emerald-400' :
                      draft.result === 'LOSS' ? 'bg-red-500/20 text-red-400' : 'bg-[#C89B3C]/20 text-[#C89B3C]'
                    }`}>{draft.result}</span>
                  </div>
                  <span className="text-xs text-[#8A9BA8] font-mono">{draft.date}</span>
                </div>
                <button onClick={() => deleteDraft(draft.id)} className="text-red-400 p-2 rounded-lg bg-white/5"><Trash2 className="w-4 h-4" /></button>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="bg-white/5 p-2 rounded-xl"><span className="text-[#0AC8B9] block font-bold">Our Bans:</span>{draft.blueTeamBans.join(', ') || '-'}</div>
                <div className="bg-white/5 p-2 rounded-xl"><span className="text-red-400 block font-bold">Enemy Bans:</span>{draft.redTeamBans.join(', ') || '-'}</div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="bg-[#0AC8B9]/10 p-2.5 rounded-xl space-y-1">
                  <span className="text-[#0AC8B9] font-bold block">Our Picks:</span>
                  {draft.ourPicks.map(p => <div key={p.role} className="flex justify-between"><span>{p.role}:</span><span className="font-bold text-white">{p.champion}</span></div>)}
                </div>
                <div className="bg-red-500/10 p-2.5 rounded-xl space-y-1">
                  <span className="text-red-400 font-bold block">Enemy Picks:</span>
                  {draft.enemyPicks.map(p => <div key={p.role} className="flex justify-between"><span>{p.role}:</span><span className="font-bold text-white">{p.champion}</span></div>)}
                </div>
              </div>
              {draft.notes && <p className="text-xs text-[#8A9BA8] bg-white/5 p-3 rounded-xl italic">&ldquo;{draft.notes}&rdquo;</p>}
            </div>
          ))}
          {savedDrafts.length === 0 && (
            <div className="col-span-2 p-8 text-center bg-[#060B14] border border-white/10 rounded-2xl text-sm text-[#8A9BA8]">
              Nessuna draft salvata. Crea la prima simulazione qui sopra!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


