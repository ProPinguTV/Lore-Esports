export interface Member {
  id: string;
  name: string;
  role: 'COACH' | 'TOP' | 'JUNGLE' | 'MID' | 'ADC' | 'SUPPORT';
  riotId: string;
  summonerName: string;
  tagLine: string;
  avatar: string;
  color: string;
  pin: string; // PIN rapido per il login rapido
  champions: string[];
}

export const TEAM_MEMBERS: Member[] = [
  {
    id: 'maxbonanza',
    name: 'MaxBonanza',
    role: 'COACH',
    riotId: 'SmokingPapers#EUW',
    summonerName: 'SmokingPapers',
    tagLine: 'EUW',
    avatar: 'https://ddragon.leagueoflegends.com/cdn/14.23.1/img/champion/MissFortune.png',
    color: '#C89B3C', // Gold
    pin: '7419',
    champions: ['MissFortune', 'Viktor', 'Azir', 'Orianna']
  },
  {
    id: 'propingutv',
    name: 'ProPinguTV',
    role: 'TOP',
    riotId: 'ProPinguTV#ITA',
    summonerName: 'ProPinguTV',
    tagLine: 'ITA',
    avatar: 'https://ddragon.leagueoflegends.com/cdn/14.23.1/img/champion/Sett.png',
    color: '#0AC8B9', // Hextech Cyan
    pin: '3825',
    champions: ['Sett', 'Aatrox', 'Renekton', 'Jax']
  },
  {
    id: 'damad',
    name: 'Damad',
    role: 'JUNGLE',
    riotId: 'TroiaYone#EUW',
    summonerName: 'TroiaYone',
    tagLine: 'EUW',
    avatar: 'https://ddragon.leagueoflegends.com/cdn/14.23.1/img/champion/Viego.png',
    color: '#FF4655', // Red / Crimson
    pin: '9148',
    champions: ['Viego', 'Yone', 'LeeSin', 'JarvanIV']
  },
  {
    id: 'panda',
    name: 'Panda',
    role: 'MID',
    riotId: 'Pandheon#Pesto',
    summonerName: 'Pandheon',
    tagLine: 'Pesto',
    avatar: 'https://ddragon.leagueoflegends.com/cdn/14.23.1/img/champion/Pantheon.png',
    color: '#0AC8B9',
    pin: '5632',
    champions: ['Pantheon', 'Ahri', 'Sylas', 'Akali']
  },
  {
    id: 'marco257',
    name: 'Marco257',
    role: 'ADC',
    riotId: 'MaiaMaronchi#9144',
    summonerName: 'MaiaMaronchi',
    tagLine: '9144',
    avatar: 'https://ddragon.leagueoflegends.com/cdn/14.23.1/img/champion/Ezreal.png',
    color: '#0AC8B9',
    pin: '2984',
    champions: ['Ezreal', 'Jinx', 'Aphelios', 'Lucian']
  },
  {
    id: 'tingly',
    name: 'Tingly',
    role: 'SUPPORT',
    riotId: 'Alexinho21#EUW',
    summonerName: 'Alexinho21',
    tagLine: 'EUW',
    avatar: 'https://ddragon.leagueoflegends.com/cdn/14.23.1/img/champion/Neeko.png',
    color: '#0AC8B9',
    pin: '6471',
    champions: ['Neeko', 'Thresh', 'Nautilus', 'Lulu']
  }
];

export const DAYS_OF_WEEK = [
  { key: 'monday', label: 'Lunedì' },
  { key: 'tuesday', label: 'Martedì' },
  { key: 'wednesday', label: 'Mercoledì' },
  { key: 'thursday', label: 'Giovedì' },
  { key: 'friday', label: 'Venerdì' },
  { key: 'saturday', label: 'Sabato' },
  { key: 'sunday', label: 'Domenica' },
];

export const TIME_SLOTS = [
  '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', 
  '20:00', '21:00', '22:00', '23:00', '00:00'
];

export interface SessionItem {
  id: string;
  title: string;
  type: 'SCRIM' | 'FLEX' | 'CLASH' | 'VOD_REVIEW' | 'TRAINING';
  dateStr: string; // YYYY-MM-DD
  time: string;
  description: string;
  opponent?: string;
  rsvps: Record<string, 'YES' | 'LATE' | 'NO'>; // memberId -> status
  createdAt: string;
}

export interface CoachNote {
  id: string;
  title: string;
  category: 'MACRO' | 'VISION' | 'DRAFT' | 'ERRORS' | 'GOALS';
  content: string;
  author: string;
  date: string;
}

export interface ChampionPoolItem {
  memberId: string;
  championName: string;
  tier: 'MAIN' | 'PRACTICE' | 'COUNTER';
}

export interface DraftSimulation {
  id: string;
  opponent: string;
  date: string;
  blueTeamBans: string[];
  redTeamBans: string[];
  ourPicks: { role: string; champion: string }[];
  enemyPicks: { role: string; champion: string }[];
  notes: string;
  result?: 'WIN' | 'LOSS' | 'PLANNED';
}
