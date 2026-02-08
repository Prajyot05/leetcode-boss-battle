"use client";

import { useEffect } from "react";
import { useBossStore } from "@/lib/stores/useBossStore";
import { BossTimer } from "./BossTimer";
import { BossHealthBar } from "./BossHealthBar";
import { ProblemCarousel } from "./ProblemCarousel";
import { LobbyScreen } from "./LobbyScreen";
import { VictoryScreen } from "./VictoryScreen";
import { DefeatScreen } from "./DefeatScreen";
import { motion, AnimatePresence } from "framer-motion";

export function BossArena() {
  const phase = useBossStore((state) => state.phase);

  // Resume timer on mount if in ARENA phase
  useEffect(() => {
    if (phase === "ARENA") {
      // Timer will be managed by the store
      // Just need to make sure the store is initialized
    }
  }, [phase]);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <AnimatePresence mode="wait">
        {phase === "LOBBY" && <LobbyScreen key="lobby" />}
        
        {phase === "ARENA" && (
          <motion.div
            key="arena"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="h-screen flex flex-col"
          >
            {/* HUD - Fixed Top Bar */}
            <div className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 shadow-lg">
              <div className="max-w-[1800px] mx-auto px-6 py-4">
                <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-8">
                  <BossHealthBar />
                  <div className="flex-1" />
                  <BossTimer />
                </div>
              </div>
            </div>

            {/* Main Arena Content */}
            <div className="flex-1 overflow-hidden bg-slate-950">
              <div className="gradient-mesh h-full">
                <div className="max-w-[1800px] mx-auto px-6 py-8 h-full">
                  <ProblemCarousel />
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="bg-slate-900/50 backdrop-blur-sm border-t border-slate-800 py-3">
              <div className="max-w-[1800px] mx-auto px-6">
                <div className="flex flex-wrap items-center justify-center lg:justify-between text-xs text-slate-500 gap-4">
                  <span className="hidden lg:inline">
                    Victory: Solve 2 of 3 problems
                  </span>
                  <span className="text-slate-400 font-medium">
                    Repovive Ascent • Boss Battle
                  </span>
                  <span className="hidden lg:inline">
                    Time-based challenge
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {phase === "VICTORY" && <VictoryScreen key="victory" />}
        
        {phase === "DEFEAT" && <DefeatScreen key="defeat" />}
      </AnimatePresence>
    </div>
  );
}
