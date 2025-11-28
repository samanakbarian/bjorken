export interface MatchStats {
  id: string;
  date: string;
  opponent: string;
  result: string; // "W", "L", "OTL"
  score: string;
  gf: number; // Goals For
  ga: number; // Goals Against
  xg_for: number; // Expected Goals For
  xg_against: number; // Expected Goals Against
  corsi_for_pct: number; // Possession metric
  shots_for: number;
}

export interface PlayerStats {
  id: string;
  name: string;
  number: number;
  position: 'F' | 'D' | 'G';
  games_played: number;
  goals: number;
  assists: number;
  points: number;
  plus_minus: number;
  toi_avg: string; // Time on ice average
  corsi_pct: number;
  faceoff_pct?: number;
  blocks?: number;
  hits?: number;
}

export interface KPIMetric {
  label: string;
  value: string | number;
  trend: 'up' | 'down' | 'neutral';
  change?: string;
  description?: string;
}

export interface TeamSeasonStats {
  goalsFor: number;
  assists: number;
  shotsOnGoal: number;
  pim: number; // Penalty Infraction Minutes
  saves: number;
  savePercentage: number;
}