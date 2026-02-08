"use client";

import { useEffect } from "react";
import { useBossStore } from "@/lib/stores/useBossStore";
import { formatTime } from "@/lib/utils";
import confetti from "canvas-confetti";
import { Trophy, Award, Target, Clock, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function VictoryScreen() {
  const returnToLobby = useBossStore((state) => state.returnToLobby);
  const problemsSolved = useBossStore((state) => state.problemsSolved);
  const totalAttempts = useBossStore((state) => state.totalAttempts);
  const timeRemaining = useBossStore((state) => state.timeRemaining);
  const battleStartTime = useBossStore((state) => state.battleStartTime);

  // Calculate time taken
  const timeTaken = battleStartTime 
    ? Math.floor((Date.now() - battleStartTime) / 1000)
    : 2700 - timeRemaining;

  const accuracy = totalAttempts > 0 
    ? Math.round((problemsSolved / totalAttempts) * 100)
    : 100;

  useEffect(() => {
    // Confetti burst
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.6 },
        colors: ["#6366f1", "#10b981", "#f59e0b"],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.6 },
        colors: ["#6366f1", "#10b981", "#f59e0b"],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden bg-slate-950"
    >
      {/* Subtle Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-slate-950 to-indigo-500/5" />
      
      <div className="relative z-10 max-w-4xl w-full space-y-8">
        {/* Victory Banner */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 15,
            delay: 0.2,
          }}
          className="text-center"
        >
          <motion.h1
            className="text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 via-indigo-500 to-indigo-600 mb-4"
          >
            VICTORY
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-2xl text-slate-400"
          >
            You have defeated the Graph Theory Golem!
          </motion.p>
        </motion.div>

        {/* Silver Badge */}
        <motion.div
          initial={{ scale: 0, rotate: 0 }}
          animate={{ scale: 1, rotate: 360 }}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 20,
            delay: 0.8,
          }}
          className="flex justify-center"
        >
          <div className="relative w-48 h-48 rounded-full border-8 border-slate-400 bg-gradient-to-br from-slate-300 to-slate-500 flex items-center justify-center shadow-xl">
            <Award className="w-24 h-24 text-slate-700" />
            <div className="absolute -bottom-4 bg-slate-800 border-2 border-slate-400 px-6 py-2 rounded-full shadow-lg">
              <span className="text-slate-300 font-bold text-sm">SILVER</span>
            </div>
          </div>
        </motion.div>

        {/* Stats Card */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-8 shadow-xl"
        >
          <h3 className="text-2xl font-bold text-center text-white mb-6">
            Battle Summary
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/10 border-2 border-emerald-500 flex items-center justify-center">
                <Trophy className="w-8 h-8 text-emerald-500" />
              </div>
              <p className="text-sm text-slate-400">Problems Solved</p>
              <p className="text-3xl font-bold text-white">{problemsSolved}/3</p>
            </div>

            <div className="text-center space-y-2">
              <div className="w-16 h-16 mx-auto rounded-full bg-indigo-500/10 border-2 border-indigo-500 flex items-center justify-center">
                <Clock className="w-8 h-8 text-indigo-500" />
              </div>
              <p className="text-sm text-slate-400">Time Taken</p>
              <p className="text-3xl font-bold text-white">{formatTime(timeTaken)}</p>
            </div>

            <div className="text-center space-y-2">
              <div className="w-16 h-16 mx-auto rounded-full bg-indigo-500/10 border-2 border-indigo-600 flex items-center justify-center">
                <Target className="w-8 h-8 text-indigo-600" />
              </div>
              <p className="text-sm text-slate-400">Total Attempts</p>
              <p className="text-3xl font-bold text-white">{totalAttempts}</p>
            </div>

            <div className="text-center space-y-2">
              <div className="w-16 h-16 mx-auto rounded-full bg-amber-500/10 border-2 border-amber-500 flex items-center justify-center">
                <Award className="w-8 h-8 text-amber-500" />
              </div>
              <p className="text-sm text-slate-400">Accuracy</p>
              <p className="text-3xl font-bold text-white">{accuracy}%</p>
            </div>
          </div>
        </motion.div>

        {/* Return Button */}
        <motion.button
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.5 }}
          onClick={returnToLobby}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-6 rounded-xl font-bold text-xl tracking-wide bg-gradient-to-r from-indigo-500 to-indigo-600 text-white hover:from-indigo-600 hover:to-indigo-700 shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-4"
        >
          Return to Lobby
          <ArrowRight className="w-6 h-6" />
        </motion.button>
      </div>
    </motion.div>
  );
}
