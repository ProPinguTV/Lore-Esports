import { TEAM_MEMBERS, SessionItem, CoachNote, ChampionPoolItem, DraftSimulation } from '@/types';

// Storage locale di fallback nel filesystem / localStorage
const IS_SERVER = typeof window === 'undefined';

export interface AppData {
  availabilities: Record<string, string>; // "memberId_day_time": "true"
  sessions: SessionItem[];
  coachNotes: CoachNote[];
  championPools: ChampionPoolItem[];
  drafts: DraftSimulation[];
}


const DEFAULT_DATA: AppData = {
  availabilities: {
    // Esempio default precaricato per testing immediato
    'propingutv_monday_21:00': 'true',
    'damad_monday_21:00': 'true',
    'panda_monday_21:00': 'true',
    'marco257_monday_21:00': 'true',
    'tingly_monday_21:00': 'true',
    'maxbonanza_monday_21:00': 'true',

    'propingutv_wednesday_21:00': 'true',
    'damad_wednesday_21:00': 'true',
    'panda_wednesday_21:00': 'true',
    'marco257_wednesday_21:00': 'true',
    'tingly_wednesday_21:00': 'true',
    'maxbonanza_wednesday_21:00': 'true',
  },
  sessions: [
    {
      id: 'session-1',
      title: 'Scrim Ufficiale Bo3 vs Unknown Team',
      type: 'SCRIM',
      dateStr: new Date().toISOString().split('T')[0],
      time: '21:00',
      description: 'Primo test match della settimana. Focus su early jungle tracking e dragon setup.',
      opponent: 'Unknown Team',
      rsvps: {
        'maxbonanza': 'YES',
        'propingutv': 'YES',
        'damad': 'YES',
        'panda': 'YES',
        'marco257': 'YES',
        'tingly': 'YES',
      },
      createdAt: new Date().toISOString()
    }
  ],
  coachNotes: [
    {
      id: 'note-1',
      title: 'Priorità Macro & Wave Management Botlane',
      category: 'MACRO',
      content: 'Marco257 e Tingly devono sincronizzare il push al livello 2 nei match favorevoli. Damad deve essere pronto per il counter-gank.',
      author: 'MaxBonanza',
      date: '2026-03-30'
    },
    {
      id: 'note-2',
      title: 'Vision Control Primo Drago',
      category: 'VISION',
      content: 'Control ward di Panda a mid river obbligatoria 1:30 prima del spawn del drago. Tingly deve pulire l\'area con l\'oracolo.',
      author: 'MaxBonanza',
      date: '2026-03-30'
    }
  ],
  championPools: TEAM_MEMBERS.flatMap(m => 
    m.champions.map(c => ({
      memberId: m.id,
      championName: c,
      tier: 'MAIN' as const
    }))
  ),
  drafts: []
};

// Funzioni helper per leggere/scrivere dati (Supporta localStorage per client e fallback JSON se necessario)
export function getLocalData(): AppData {
  if (IS_SERVER) return DEFAULT_DATA;
  try {
    const raw = localStorage.getItem('lore_esports_data');
    if (!raw) {
      localStorage.setItem('lore_esports_data', JSON.stringify(DEFAULT_DATA));
      return DEFAULT_DATA;
    }
    return JSON.parse(raw);
  } catch {
    return DEFAULT_DATA;
  }
}

export function saveLocalData(data: AppData): void {
  if (IS_SERVER) return;
  try {
    localStorage.setItem('lore_esports_data', JSON.stringify(data));
    // Trigger storage event for reactivity in same tab
    window.dispatchEvent(new Event('lore_data_changed'));
  } catch (err) {
    console.error('Failed to save local data', err);
  }
}
