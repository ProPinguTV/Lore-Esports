'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { TEAM_MEMBERS, DAYS_OF_WEEK, TIME_SLOTS } from '@/types';
import { CheckCircle2, Clock, Users, Calendar, AlertCircle } from 'lucide-react';

export default function CalendarView() {
  const { currentMember, data, updateAvailability } = useAuth();
  const [selectedDay, setSelectedDay] = useState('monday');

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="bg-[#091428] border border-[#C89B3C]/30 rounded-3xl p-6 shadow-xl">
        <h2 className="font-serif font-bold text-2xl text-white mb-2">Calendario Orari & Heatmap Squadra</h2>
        <p className="text-sm text-[#8A9BA8] mb-6">
          Seleziona il tuo profilo per segnare quando sei libero. La heatmap calcola in tempo reale i momenti migliori in cui 5 player (o 5 + Coach) sono pronti!
        </p>

        {/* Day Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {DAYS_OF_WEEK.map(day => (
            <button
              key={day.key}
              onClick={() => setSelectedDay(day.key)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold font-mono transition-all ${
                selectedDay === day.key
                  ? 'bg-gradient-to-r from-[#C89B3C] to-[#b8860b] text-[#060B14] shadow-lg shadow-[#C89B3C]/20'
                  : 'bg-[#060B14] text-[#8A9BA8] border border-white/5 hover:text-white'
              }`}
            >
              {day.label}
            </button>
          ))}
        </div>

        {/* Heatmap Grid */}
        <div className="space-y-3">
          {TIME_SLOTS.map(time => {
            // Count available players for this slot
            const availableMembers = TEAM_MEMBERS.filter(m => data.availabilities[`${m.id}_${selectedDay}_${time}`]);
            const count = availableMembers.length;
            const hasCoach = availableMembers.some(m => m.role === 'COACH');
            const isFullTeam = count >= 5;

            return (
              <div key={time} className={`p-4 rounded-2xl border transition-all ${
                isFullTeam && hasCoach ? 'bg-[#C89B3C]/15 border-[#C89B3C]/50 shadow-lg shadow-[#C89B3C]/10' :
                isFullTeam ? 'bg-[#0AC8B9]/15 border-[#0AC8B9]/50 shadow-lg shadow-[#0AC8B9]/10' :
                'bg-[#060B14]/60 border-white/5'
              }`}>
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  
                  {/* Time & Status badge */}
                  <div className="flex items-center space-x-3 min-w-[140px]">
                    <div className="p-2 bg-white/5 rounded-xl font-mono font-bold text-white text-sm">
                      {time}
                    </div>
                    <div>
                      {isFullTeam && hasCoach ? (
                        <span className="text-[10px] px-2 py-0.5 rounded bg-[#C89B3C]/20 text-[#C89B3C] border border-[#C89B3C]/40 font-mono font-bold">
                          🏆 5/5 + COACH
                        </span>
                      ) : isFullTeam ? (
                        <span className="text-[10px] px-2 py-0.5 rounded bg-[#0AC8B9]/20 text-[#0AC8B9] border border-[#0AC8B9]/40 font-mono font-bold">
                          ⚡ 5/5 PLAYER PRONTI
                        </span>
                      ) : (
                        <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-[#8A9BA8] font-mono">
                          {count}/5 Player Pronti
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Member toggles or badges */}
                  <div className="flex flex-wrap items-center gap-2 flex-1">
                    {TEAM_MEMBERS.map(m => {
                      const isAvailable = !!data.availabilities[`${m.id}_${selectedDay}_${time}`];
                      const isMe = currentMember?.id === m.id;

                      return (
                        <button
                          key={m.id}
                          disabled={!isMe}
                          onClick={() => {
                            if (isMe) {
                              updateAvailability(m.id, selectedDay, time, !isAvailable);
                            }
                          }}
                          className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all ${
                            isAvailable
                              ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300 shadow-sm'
                              : 'bg-white/5 border-white/5 text-[#8V9BA8] opacity-60'
                          } ${isMe ? 'cursor-pointer hover:opacity-100 ring-2 ring-[#C89B3C]/30' : 'cursor-default'}`}
                          title={isMe ? 'Clicca per cambiare la tua disponibilità' : m.name}
                        >
                          <img src={m.avatar} alt={m.name} className="w-5 h-5 rounded object-cover" />
                          <span className="font-bold">{m.name}</span>
                          <span className="text-[10px] opacity-75">({m.role})</span>
                        </button>
                      );
                    })}
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
