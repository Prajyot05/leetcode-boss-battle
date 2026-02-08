"use client";

import { useBossStore } from "@/lib/stores/useBossStore";
import { GRAPH_THEORY_BOSS } from "@/lib/data/mockProblems";
import { Heart, Shield } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function BossHealthBar() {
  const bossHealth = useBossStore((state) => state.bossHealth);

  return (
    <div className="flex items-center gap-4">
      {/* Boss Avatar */}
      <div className="flex flex-col items-center">
        <div className="w-14 h-14 rounded-xl border border-indigo-500/30 bg-gradient-to-br from-indigo-500/10 to-slate-900 flex items-center justify-center">
          <Shield className="w-7 h-7 text-indigo-400" />
        </div>
        <span className="text-xs text-slate-500 mt-1 font-semibold">
          Lv.{GRAPH_THEORY_BOSS.level}
        </span>
      </div>

      {/* Health Info */}
      <div className="flex-1">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-white">
            {GRAPH_THEORY_BOSS.name}
          </span>
          <span className="text-xs text-slate-500">
            {bossHealth}/{GRAPH_THEORY_BOSS.maxHealth} HP
          </span>
        </div>

        {/* Health Segments */}
        <div className="flex gap-2">
          {Array.from({ length: GRAPH_THEORY_BOSS.maxHealth }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{
                opacity: i < bossHealth ? 1 : 0.3,
                scale: i < bossHealth ? 1 : 0.95,
              }}
              transition={{ duration: 0.3 }}
              className={`flex-1 h-2.5 rounded-full relative overflow-hidden ${
                i < bossHealth
                  ? "bg-gradient-to-r from-emerald-500 to-emerald-400"
                  : "bg-slate-800"
              }`}
            >
              {i < bossHealth && (
                <div className="absolute inset-0 bg-white/20" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
