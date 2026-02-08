"use client";

import { useEffect, useState } from "react";
import { useBossStore } from "@/lib/stores/useBossStore";
import { formatCountdown, formatTime } from "@/lib/utils";
import { Skull, Clock, XCircle, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

export function DefeatScreen() {
  const returnToLobby = useBossStore((state) => state.returnToLobby);
  const cooldownUntil = useBossStore((state) => state.cooldownUntil);
  const timeRemaining = useBossStore((state) => state.timeRemaining);
  const problemsSolved = useBossStore((state) => state.problemsSolved);

  const [cooldownText, setCooldownText] = useState("");

  const reason = timeRemaining === 0 ? "Time Expired" : "Gave Up";

  // Update cooldown countdown
  useEffect(() => {
    if (!cooldownUntil) return;

    const interval = setInterval(() => {
      const remaining = formatCountdown(cooldownUntil);
      setCooldownText(remaining);
    }, 1000);

    return () => clearInterval(interval);
  }, [cooldownUntil]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden bg-slate-950"
    >
      {/* Subtle Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-rose-500/5 via-slate-950 to-slate-900" />

      <div className="relative z-10 max-w-4xl w-full space-y-8">
        {/* Defeat Banner */}
        <motion.div
          initial={{ scale: 0, rotate: 0 }}
          animate={{
            scale: 1,
            rotate: [0, -2, 2, -2, 2, 0],
          }}
          transition={{
            scale: { type: "spring", stiffness: 150, damping: 20, delay: 0.2 },
            rotate: { duration: 0.5, delay: 0.6 },
          }}
          className="text-center"
        >
          <Skull className="w-32 h-32 text-rose-500 mx-auto mb-6" />
          <motion.h1
            className="text-8xl font-bold text-rose-500 mb-4"
          >
            DEFEAT
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-xl text-slate-400"
          >
            The boss has overwhelmed you...
          </motion.p>
        </motion.div>

        {/* Defeat Info Card */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-8 shadow-xl"
        >
          <div className="space-y-6">
            {/* Defeat Reason */}
            <div className="text-center pb-6 border-b border-slate-800">
              <div className="flex items-center justify-center gap-3 mb-3">
                <XCircle className="w-6 h-6 text-rose-500" />
                <h3 className="text-xl font-bold text-white">Defeat Reason</h3>
              </div>
              <p className="text-2xl font-bold text-rose-500">{reason}</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center space-y-2">
                <p className="text-sm text-slate-400">Problems Solved</p>
                <p className="text-4xl font-bold text-white">
                  {problemsSolved}<span className="text-slate-500">/3</span>
                </p>
              </div>
              <div className="text-center space-y-2">
                <p className="text-sm text-slate-400">Time Remaining</p>
                <p className="text-4xl font-bold text-white">
                  {formatTime(timeRemaining)}
                </p>
              </div>
            </div>

            {/* Boss Taunt */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 text-center">
              <p className="text-slate-400 italic leading-relaxed">
                "You were not prepared. The graph's complexity has proven too great for you. Return when you are stronger."
              </p>
              <p className="text-sm text-slate-500 mt-2">— Graph Theory Golem</p>
            </div>
          </div>
        </motion.div>

        {/* Cooldown Card */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-lg"
        >
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-3">
              <Clock className="w-6 h-6 text-indigo-500" />
              <h3 className="text-xl font-bold text-white">Boss Recovery Period</h3>
            </div>
            <p className="text-slate-400">
              The boss needs time to recover. You may challenge again in:
            </p>
            <div className="bg-slate-950 border border-slate-800 rounded-xl py-6">
              <p className="text-5xl font-bold text-indigo-500 font-mono">
                {cooldownText}
              </p>
            </div>
            <p className="text-sm text-slate-500">
              Use this time to study algorithms and prepare for your next attempt.
            </p>
          </div>
        </motion.div>

        {/* Return Button */}
        <motion.button
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.4 }}
          onClick={returnToLobby}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-6 rounded-xl font-bold text-xl tracking-wide bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 hover:border-slate-600 transition-all flex items-center justify-center gap-4 shadow-lg"
        >
          <ArrowLeft className="w-6 h-6" />
          Return to Lobby
        </motion.button>
      </div>
    </motion.div>
  );
}
