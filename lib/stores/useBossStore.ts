import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { BossStore, BossState, BossActions, ProblemStatus } from "@/types/boss";

const BATTLE_DURATION = 2700; // 45 minutes in seconds
const COOLDOWN_DURATION = 12 * 60 * 60 * 1000; // 12 hours in milliseconds
const BOSS_MAX_HEALTH = 3;

// Initial state factory
const getInitialState = (): Omit<BossStore, keyof BossActions> => ({
  phase: "LOBBY",
  bossHealth: BOSS_MAX_HEALTH,
  currentProblemIndex: 0,
  problemStatuses: ["ACTIVE", "LOCKED", "LOCKED"],
  timeRemaining: BATTLE_DURATION,
  battleStartTime: null,
  cooldownUntil: null,
  submissions: [],
  problemsSolved: 0,
  totalAttempts: 0,
});

let timerInterval: NodeJS.Timeout | null = null;

export const useBossStore = create<BossStore>()(
  persist(
    (set, get) => ({
      ...getInitialState(),

      // Start the battle
      startBattle: () => {
        const state = get();
        
        // Check if cooldown is active
        if (state.cooldownUntil && Date.now() < state.cooldownUntil) {
          console.warn("Boss is recovering. Cooldown still active.");
          return;
        }

        set({
          phase: "ARENA",
          bossHealth: BOSS_MAX_HEALTH,
          currentProblemIndex: 0,
          problemStatuses: ["ACTIVE", "LOCKED", "LOCKED"],
          timeRemaining: BATTLE_DURATION,
          battleStartTime: Date.now(),
          submissions: [],
          problemsSolved: 0,
          totalAttempts: 0,
          cooldownUntil: null,
        });

        // Start the countdown timer
        if (timerInterval) {
          clearInterval(timerInterval);
        }

        timerInterval = setInterval(() => {
          const currentState = get();
          
          if (currentState.phase !== "ARENA") {
            if (timerInterval) {
              clearInterval(timerInterval);
              timerInterval = null;
            }
            return;
          }

          if (currentState.timeRemaining <= 1) {
            // Time's up - defeat
            if (timerInterval) {
              clearInterval(timerInterval);
              timerInterval = null;
            }
            get().endBattle(false);
            return;
          }

          get().tick();
        }, 1000);
      },

      // Tick the timer down
      tick: () => {
        set((state) => ({
          timeRemaining: Math.max(0, state.timeRemaining - 1),
        }));
      },

      // End the battle
      endBattle: (victory: boolean) => {
        if (timerInterval) {
          clearInterval(timerInterval);
          timerInterval = null;
        }

        if (victory) {
          set({ phase: "VICTORY" });
        } else {
          // Defeat - set 12-hour cooldown
          set({
            phase: "DEFEAT",
            cooldownUntil: Date.now() + COOLDOWN_DURATION,
          });
        }
      },

      // Return to lobby
      returnToLobby: () => {
        if (timerInterval) {
          clearInterval(timerInterval);
          timerInterval = null;
        }

        const state = get();
        set({
          phase: "LOBBY",
          bossHealth: BOSS_MAX_HEALTH,
          currentProblemIndex: 0,
          problemStatuses: ["ACTIVE", "LOCKED", "LOCKED"],
          timeRemaining: BATTLE_DURATION,
          battleStartTime: null,
          // Preserve cooldown if it exists
          cooldownUntil: state.cooldownUntil,
        });
      },

      // Select a problem tab
      selectProblem: (index: number) => {
        const state = get();
        
        // Can't select locked problems
        if (state.problemStatuses[index] === "LOCKED") {
          console.warn("Problem is locked. Solve previous problems first.");
          return;
        }

        set({ currentProblemIndex: index });
      },

      // Submit a problem solution
      submitProblem: (code: string, verdict: "ACCEPTED" | "WRONG_ANSWER") => {
        const state = get();
        const problemIndex = state.currentProblemIndex;
        const problemId = ["A", "B", "C"][problemIndex];
        
        // Calculate time spent (from battle start)
        const timeSpent = state.battleStartTime 
          ? Math.floor((Date.now() - state.battleStartTime) / 1000)
          : 0;

        // Create submission record
        const submission = {
          problemId,
          code,
          timestamp: Date.now(),
          verdict,
          timeSpent,
        };

        const newSubmissions = [...state.submissions, submission];
        const newTotalAttempts = state.totalAttempts + 1;

        if (verdict === "ACCEPTED") {
          // Mark problem as conquered
          const newStatuses = [...state.problemStatuses];
          newStatuses[problemIndex] = "CONQUERED";

          // Unlock next problem if exists
          if (problemIndex < 2 && newStatuses[problemIndex + 1] === "LOCKED") {
            newStatuses[problemIndex + 1] = "ACTIVE";
          }

          // Reduce boss health
          const newBossHealth = Math.max(0, state.bossHealth - 1);
          const newProblemsSolved = state.problemsSolved + 1;

          set({
            problemStatuses: newStatuses as [ProblemStatus, ProblemStatus, ProblemStatus],
            bossHealth: newBossHealth,
            submissions: newSubmissions,
            problemsSolved: newProblemsSolved,
            totalAttempts: newTotalAttempts,
          });

          // Check victory condition: 2 out of 3 problems solved
          if (newProblemsSolved >= 2) {
            setTimeout(() => {
              get().endBattle(true);
            }, 1500); // Delay for animation
          }
        } else {
          // Mark as failed but allow retry
          const newStatuses = [...state.problemStatuses];
          newStatuses[problemIndex] = "FAILED";
          
          // Allow retry - set back to ACTIVE after a moment
          setTimeout(() => {
            const currentState = get();
            const retryStatuses = [...currentState.problemStatuses];
            if (retryStatuses[problemIndex] === "FAILED") {
              retryStatuses[problemIndex] = "ACTIVE";
              set({ problemStatuses: retryStatuses as [ProblemStatus, ProblemStatus, ProblemStatus] });
            }
          }, 2000);

          set({
            problemStatuses: newStatuses as [ProblemStatus, ProblemStatus, ProblemStatus],
            submissions: newSubmissions,
            totalAttempts: newTotalAttempts,
          });
        }
      },

      // Development helpers
      resetAll: () => {
        if (timerInterval) {
          clearInterval(timerInterval);
          timerInterval = null;
        }
        set(getInitialState());
      },

      forceVictory: () => {
        set({
          phase: "VICTORY",
          problemsSolved: 2,
          bossHealth: 0,
        });
        if (timerInterval) {
          clearInterval(timerInterval);
          timerInterval = null;
        }
      },
    }),
    {
      name: "boss-battle-state",
      // Only persist certain fields
      partialize: (state) => ({
        phase: state.phase,
        bossHealth: state.bossHealth,
        currentProblemIndex: state.currentProblemIndex,
        problemStatuses: state.problemStatuses,
        timeRemaining: state.timeRemaining,
        battleStartTime: state.battleStartTime,
        cooldownUntil: state.cooldownUntil,
        submissions: state.submissions,
        problemsSolved: state.problemsSolved,
        totalAttempts: state.totalAttempts,
      }),
    }
  )
);
