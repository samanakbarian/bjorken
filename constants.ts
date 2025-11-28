import { KPIMetric, MatchStats, PlayerStats, TeamSeasonStats } from './types';

export const KPI_DATA: KPIMetric[] = [
  { label: "Tabellplacering", value: "2:a", trend: "neutral", description: "Hockeyallsvenskan" },
  { label: "Poängsnitt", value: "2.15", trend: "up", change: "+0.15 vs föreg." },
  { label: "Powerplay %", value: "28.4%", trend: "up", change: "Bäst i ligan" },
  { label: "Boxplay %", value: "81.2%", trend: "down", change: "-1.2% vs föreg." },
  { label: "Corsi For %", value: "54.8%", trend: "up", description: "5v5 Dominans" },
];

export const TEAM_SEASON_STATS: TeamSeasonStats = {
  goalsFor: 42,
  assists: 71,
  shotsOnGoal: 408,
  pim: 104,
  saves: 298,
  savePercentage: 91.5
};

export const MATCH_HISTORY: MatchStats[] = [
  { id: '1', date: '2024-10-25', opponent: 'MoDo Hockey', result: 'W', score: '4-2', gf: 4, ga: 2, xg_for: 3.8, xg_against: 1.9, corsi_for_pct: 58, shots_for: 34 },
  { id: '2', date: '2024-10-22', opponent: 'Djurgårdens IF', result: 'L', score: '2-3', gf: 2, ga: 3, xg_for: 2.1, xg_against: 2.4, corsi_for_pct: 48, shots_for: 28 },
  { id: '3', date: '2024-10-18', opponent: 'AIK', result: 'W', score: '5-1', gf: 5, ga: 1, xg_for: 4.5, xg_against: 1.2, corsi_for_pct: 62, shots_for: 41 },
  { id: '4', date: '2024-10-15', opponent: 'SSK', result: 'OTL', score: '3-4', gf: 3, ga: 4, xg_for: 2.8, xg_against: 2.9, corsi_for_pct: 51, shots_for: 30 },
  { id: '5', date: '2024-10-12', opponent: 'Mora IK', result: 'W', score: '3-0', gf: 3, ga: 0, xg_for: 2.5, xg_against: 1.8, corsi_for_pct: 53, shots_for: 25 },
];

// Data for the trend chart
export const SEASON_TREND_DATA = [
  { match: 1, opponent: 'TIK', gf: 3, ga: 2, xg: 2.8 },
  { match: 2, opponent: 'BIF', gf: 2, ga: 4, xg: 2.1 },
  { match: 3, opponent: 'MIK', gf: 5, ga: 1, xg: 4.2 },
  { match: 4, opponent: 'AIS', gf: 1, ga: 1, xg: 1.5 },
  { match: 5, opponent: 'VIK', gf: 4, ga: 2, xg: 3.9 },
  { match: 6, opponent: 'KIK', gf: 3, ga: 3, xg: 2.6 },
  { match: 7, opponent: 'MOD', gf: 4, ga: 2, xg: 3.8 },
];

export const PLAYERS: PlayerStats[] = [
  { id: 'p1', name: 'M. Meyer', number: 71, position: 'F', games_played: 12, goals: 8, assists: 10, points: 18, plus_minus: 8, toi_avg: "19:30", corsi_pct: 59, faceoff_pct: 42, blocks: 5, hits: 12 },
  { id: 'p2', name: 'D. Rahimi', number: 4, position: 'D', games_played: 12, goals: 1, assists: 6, points: 7, plus_minus: 12, toi_avg: "22:45", corsi_pct: 52, faceoff_pct: 0, blocks: 24, hits: 35 },
  { id: 'p3', name: 'F. Forsberg', number: 10, position: 'F', games_played: 11, goals: 5, assists: 4, points: 9, plus_minus: -1, toi_avg: "16:15", corsi_pct: 48, faceoff_pct: 55, blocks: 8, hits: 15 },
];