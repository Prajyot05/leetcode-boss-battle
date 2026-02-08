/**
 * Boss Battle Type Definitions
 * Core types for the gamified competitive programming feature
 */

export type Difficulty = "Easy" | "Medium" | "Hard";

export type BossPhase = "LOBBY" | "ARENA" | "VICTORY" | "DEFEAT";

export type ProblemStatus = "LOCKED" | "ACTIVE" | "CONQUERED" | "FAILED";

export interface TestCase {
  input: string;
  output: string;
  explanation?: string;
}

export interface BossProblem {
  id: string;
  title: string;
  difficulty: Difficulty;
  description: string;
  constraints: string[];
  examples: TestCase[];
  testCases: TestCase[];
  hints?: string[];
}

export interface Boss {
  id: string;
  name: string;
  level: number;
  maxHealth: number;
  description: string;
  lore: string;
  imageUrl?: string;
}

export interface Submission {
  problemId: string;
  code: string;
  timestamp: number;
  verdict: "ACCEPTED" | "WRONG_ANSWER" | "TIME_LIMIT" | "RUNTIME_ERROR";
  timeSpent: number; // seconds spent before submission
}

export interface BossState {
  // Phase Management
  phase: BossPhase;
  
  // Boss Stats
  bossHealth: number; // 0-3 (3 segments)
  
  // Problem Management
  currentProblemIndex: number; // 0, 1, or 2 for problems A, B, C
  problemStatuses: [ProblemStatus, ProblemStatus, ProblemStatus];
  
  // Timer
  timeRemaining: number; // in seconds (starts at 2700 = 45 minutes)
  battleStartTime: number | null; // Unix timestamp when battle started
  
  // Cooldown (for defeat)
  cooldownUntil: number | null; // Unix timestamp when cooldown expires
  
  // Submissions History
  submissions: Submission[];
  
  // Statistics
  problemsSolved: number;
  totalAttempts: number;
}

export interface BossActions {
  // Battle Lifecycle
  startBattle: () => void;
  endBattle: (victory: boolean) => void;
  returnToLobby: () => void;
  
  // Problem Navigation
  selectProblem: (index: number) => void;
  
  // Submission
  submitProblem: (code: string, verdict: "ACCEPTED" | "WRONG_ANSWER") => void;
  
  // Timer
  tick: () => void; // Decrements timer by 1 second
  
  // Development/Testing
  resetAll: () => void;
  forceVictory: () => void;
}

export type BossStore = BossState & BossActions;
