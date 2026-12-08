-- SQL schema da copiare nel pannello SQL Editor di Supabase se vuoi il database online 24/7

CREATE TABLE IF NOT EXISTS lore_availability (
  id TEXT PRIMARY KEY, -- formato: "memberId_day_time"
  member_id TEXT NOT NULL,
  day TEXT NOT NULL,
  time_slot TEXT NOT NULL,
  is_available BOOLEAN DEFAULT TRUE,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS lore_sessions (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  type TEXT NOT NULL,
  date_str TEXT NOT NULL,
  time TEXT NOT NULL,
  description TEXT,
  opponent TEXT,
  rsvps JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS lore_coach_notes (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  content TEXT NOT NULL,
  author TEXT NOT NULL,
  date TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS lore_champion_pools (
  id TEXT PRIMARY KEY, -- "memberId_championName"
  member_id TEXT NOT NULL,
  champion_name TEXT NOT NULL,
  tier TEXT NOT NULL
);

-- Abilita Row Level Security opzionale o lascialo aperto per il team
ALTER TABLE lore_availability ENABLE ROW LEVEL SECURITY;
ALTER TABLE lore_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE lore_coach_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE lore_champion_pools ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public access to lore_availability" ON lore_availability FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public access to lore_sessions" ON lore_sessions FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public access to lore_coach_notes" ON lore_coach_notes FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public access to lore_champion_pools" ON lore_champion_pools FOR ALL USING (true) WITH CHECK (true);
