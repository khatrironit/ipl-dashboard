export interface Team {
  id: string;
  name: string;
  shortName: string;
  logo?: string;
  primaryColor?: string;
}

export interface Match {
  id: string;
  matchNumber: string;
  team1: Team;
  team2: Team;
  venue: string;
  date: string;
  time: string;
  status: "upcoming" | "live" | "completed" | "cancelled";
  result?: string;
  score1?: string;
  score2?: string;
  overs1?: string;
  overs2?: string;
  toss?: string;
  matchType: "group" | "playoff" | "final";
}

export interface LiveMatch extends Match {
  currentInnings: number;
  currentScore: string;
  currentOvers: string;
  requiredRunRate?: string;
  currentRunRate?: string;
  lastBall: string;
  commentary: string[];
  recentOvers: string[];
}

export interface PointsTableEntry {
  position: number;
  team: Team;
  played: number;
  won: number;
  lost: number;
  tied: number;
  noResult: number;
  points: number;
  netRunRate: number;
  forRuns: number;
  forOvers: number;
  againstRuns: number;
  againstOvers: number;
}

export interface Player {
  id: string;
  name: string;
  team: Team;
  role: "batsman" | "bowler" | "all-rounder" | "wicket-keeper";
  battingStyle?: string;
  bowlingStyle?: string;
}

export interface ScrapingResult {
  success: boolean;
  data?: {
    liveMatch?: LiveMatch;
    upcomingMatches: Match[];
    pointsTable: PointsTableEntry[];
    schedule: Match[];
  };
  error?: string;
  lastUpdated: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: string;
}
