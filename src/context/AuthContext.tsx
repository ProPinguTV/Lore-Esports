'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { TEAM_MEMBERS, Member } from '@/types';
import { getLocalData, saveLocalData, AppData } from '@/lib/db';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

interface AuthContextType {
  currentMember: Member | null;
  loginAs: (memberId: string, pin: string) => boolean;
  logout: () => void;
  data: AppData;
  updateAvailability: (memberId: string, day: string, time: string, isAvailable: boolean) => void;
  addSession: (session: any) => void;
  updateSessionRsvp: (sessionId: string, memberId: string, status: 'YES' | 'LATE' | 'NO') => void;
  deleteSession: (sessionId: string) => void;
  addCoachNote: (note: any) => void;
  deleteCoachNote: (noteId: string) => void;
  addChampionPool: (memberId: string, championName: string, tier: 'MAIN' | 'PRACTICE' | 'COUNTER') => void;
  deleteChampionPool: (memberId: string, championName: string) => void;
  isOnlineDb: boolean;
  addDraft: (draft: any) => void;
  deleteDraft: (draftId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentMember, setCurrentMember] = useState<Member | null>(null);
  const [data, setData] = useState<AppData>(getLocalData());
  const [isOnlineDb, setIsOnlineDb] = useState<boolean>(isSupabaseConfigured);

  useEffect(() => {
    const savedId = sessionStorage.getItem('lore_current_member');
    if (savedId) {
      const found = TEAM_MEMBERS.find(m => m.id === savedId);
      if (found) setCurrentMember(found);
    }
  }, []);

  useEffect(() => {
    const handleStorageChange = () => setData(getLocalData());
    window.addEventListener('lore_data_changed', handleStorageChange);
    return () => window.removeEventListener('lore_data_changed', handleStorageChange);
  }, []);

  const loginAs = (memberId: string, pin: string) => {
    const member = TEAM_MEMBERS.find(m => m.id === memberId);
    if (member && member.pin === pin) {
      setCurrentMember(member);
      sessionStorage.setItem('lore_current_member', member.id);
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentMember(null);
    sessionStorage.removeItem('lore_current_member');
  };

  const updateAvailability = (memberId: string, day: string, time: string, isAvailable: boolean) => {
    const key = `${memberId}_${day}_${time}`;
    const newAvail = { ...data.availabilities };
    if (isAvailable) newAvail[key] = 'true';
    else delete newAvail[key];

    const newData = { ...data, availabilities: newAvail };
    setData(newData);
    saveLocalData(newData);
  };

  const addSession = (sessionItem: any) => {
    const newSessions = [sessionItem, ...data.sessions];
    const newData = { ...data, sessions: newSessions };
    setData(newData);
    saveLocalData(newData);
  };

  const updateSessionRsvp = (sessionId: string, memberId: string, status: 'YES' | 'LATE' | 'NO') => {
    const newSessions = data.sessions.map(s => {
      if (s.id === sessionId) {
        return { ...s, rsvps: { ...s.rsvps, [memberId]: status } };
      }
      return s;
    });
    const newData = { ...data, sessions: newSessions };
    setData(newData);
    saveLocalData(newData);
  };

  const deleteSession = (sessionId: string) => {
    const newSessions = data.sessions.filter(s => s.id !== sessionId);
    const newData = { ...data, sessions: newSessions };
    setData(newData);
    saveLocalData(newData);
  };

  const addCoachNote = (note: any) => {
    const newNotes = [note, ...data.coachNotes];
    const newData = { ...data, coachNotes: newNotes };
    setData(newData);
    saveLocalData(newData);
  };

  const deleteCoachNote = (noteId: string) => {
    const newNotes = data.coachNotes.filter(n => n.id !== noteId);
    const newData = { ...data, coachNotes: newNotes };
    setData(newData);
    saveLocalData(newData);
  };

  const addChampionPool = (memberId: string, championName: string, tier: 'MAIN' | 'PRACTICE' | 'COUNTER') => {
    const filtered = data.championPools.filter(c => !(c.memberId === memberId && c.championName.toLowerCase() === championName.toLowerCase()));
    const newPools = [...filtered, { memberId, championName, tier }];
    const newData = { ...data, championPools: newPools };
    setData(newData);
    saveLocalData(newData);
  };

  const deleteChampionPool = (memberId: string, championName: string) => {
    const newPools = data.championPools.filter(c => !(c.memberId === memberId && c.championName.toLowerCase() === championName.toLowerCase()));
    const newData = { ...data, championPools: newPools };
    setData(newData);
    saveLocalData(newData);
  };

  const addDraft = (draft: any) => {
    const drafts = data.drafts || [];
    const newDrafts = [draft, ...drafts];
    const newData = { ...data, drafts: newDrafts };
    setData(newData);
    saveLocalData(newData);
  };

  const deleteDraft = (draftId: string) => {
    const drafts = data.drafts || [];
    const newDrafts = drafts.filter(d => d.id !== draftId);
    const newData = { ...data, drafts: newDrafts };
    setData(newData);
    saveLocalData(newData);
  };

  return (
    <AuthContext.Provider value={{
      currentMember,
      loginAs,
      logout,
      data,
      addDraft,
      deleteDraft,
      updateAvailability,
      addSession,
      updateSessionRsvp,
      deleteSession,
      addCoachNote,
      deleteCoachNote,
      addChampionPool,
      deleteChampionPool,
      isOnlineDb
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
