"use client";

import { useBossStore } from "@/lib/stores/useBossStore";
import { formatTime } from "@/lib/utils";
import { AlertTriangle, Clock } from "lucide-react";
import { motion } from "framer-motion";

export function BossTimer() {
  const timeRemaining = useBossStore((state) => state.timeRemaining);
  const isCritical = timeRemaining <= 300; // 5 minutes or less

  return (
    <div
      className={`flex items-center gap-3 px-5 py-3 rounded-xl border transition-all ${
        isCritical
          ? "border-amber-500/50 bg-amber-500/5"
          : "border-slate-700 bg-slate-800/50"
      }`}
    >
      {isCritical ? (
        <AlertTriangle className="w-5 h-5 text-amber-500" />
      ) : (
        <Clock className="w-5 h-5 text-slate-400" />
      )}
      
      <div className="flex flex-col">
        <span className="text-xs text-slate-500 uppercase tracking-wider">
          Time Remaining
        </span>
        <span
          className={`text-2xl font-mono font-bold ${
            isCritical ? "text-amber-500" : "text-white"
          }`}
        >
          {formatTime(timeRemaining)}
        </span>
      </div>
    </div>
  );
}
