"use client";

import { useState, useEffect } from "react";
import { useBossStore } from "@/lib/stores/useBossStore";
import { GRAPH_THEORY_BOSS } from "@/lib/data/mockProblems";
import { isCooldownActive, formatCountdown } from "@/lib/utils";
import { Shield, Swords, AlertTriangle, CheckCircle2, Clock, ArrowRight, Lock } from "lucide-react";
import { motion } from "framer-motion";

export function LobbyScreen() {
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [cooldownTime, setCooldownTime] = useState("");
  const cooldownUntil = useBossStore((state) => state.cooldownUntil);
  const startBattle = useBossStore((state) => state.startBattle);

  const isOnCooldown = isCooldownActive(cooldownUntil);

  // Update cooldown timer
  useEffect(() => {
    if (!isOnCooldown) return;

    const interval = setInterval(() => {
      if (cooldownUntil) {
        const remaining = formatCountdown(cooldownUntil);
        setCooldownTime(remaining);

        if (!isCooldownActive(cooldownUntil)) {
          setCooldownTime("");
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [cooldownUntil, isOnCooldown]);

  const handleEnterBattle = () => {
    if (isOnCooldown) return;
    setShowWarningModal(true);
  };

  const handleConfirmStart = () => {
    setShowWarningModal(false);
    startBattle();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-zinc-950 flex items-center justify-center p-6"
    >
      <div className="max-w-4xl w-full space-y-8">
        {/* Title */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-center space-y-2"
        >
          <h1 className="text-5xl font-bold text-white">Boss Battle</h1>
          <p className="text-zinc-400">
            Test your algorithmic skills against legendary constructs
          </p>
        </motion.div>

        {/* Boss Card */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative bg-zinc-900 border border-zinc-800 rounded-xl p-8 shadow-xl"
        >
          {/* Cooldown Overlay */}
          {isOnCooldown && (
            <div className="absolute inset-0 bg-zinc-950/95 backdrop-blur-sm rounded-xl flex items-center justify-center z-10">
              <div className="text-center space-y-4">
                <Lock className="w-16 h-16 text-zinc-600 mx-auto" />
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">Battle Cooldown Active</h3>
                  <p className="text-zinc-400 mb-3">Boss is recovering. Return in:</p>
                  <p className="text-4xl font-bold text-indigo-500 font-mono">{cooldownTime}</p>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col md:flex-row gap-8 items-center">
            {/* Boss Avatar */}
            <div className="relative flex-shrink-0">
              <div className="w-40 h-40 rounded-2xl border-2 border-indigo-600 bg-gradient-to-br from-indigo-600/20 to-zinc-900 flex items-center justify-center">
                <Shield className="w-20 h-20 text-indigo-500" />
              </div>
              <div className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-lg">
                Level {GRAPH_THEORY_BOSS.level}
              </div>
            </div>

            {/* Boss Info */}
            <div className="flex-1 space-y-4">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">
                  {GRAPH_THEORY_BOSS.name}
                </h2>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {GRAPH_THEORY_BOSS.lore}
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-zinc-800/50 rounded-lg p-3 border border-zinc-700">
                  <p className="text-xs text-zinc-500 uppercase tracking-wider">Level</p>
                  <p className="text-xl font-bold text-indigo-400">{GRAPH_THEORY_BOSS.level}</p>
                </div>
                <div className="bg-zinc-800/50 rounded-lg p-3 border border-zinc-700">
                  <p className="text-xs text-zinc-500 uppercase tracking-wider">Health Points</p>
                  <p className="text-xl font-bold text-emerald-400">{GRAPH_THEORY_BOSS.maxHealth}</p>
                </div>
                <div className="bg-zinc-800/50 rounded-lg p-3 border border-zinc-700">
                  <p className="text-xs text-zinc-500 uppercase tracking-wider">Problems</p>
                  <p className="text-xl font-bold text-white">3</p>
                </div>
                <div className="bg-zinc-800/50 rounded-lg p-3 border border-zinc-700">
                  <p className="text-xs text-zinc-500 uppercase tracking-wider">Time Limit</p>
                  <p className="text-xl font-bold text-amber-400">45:00</p>
                </div>
              </div>
            </div>
          </div>

          {/* Requirements */}
          <div className="mt-6 pt-6 border-t border-zinc-800">
            <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-3">
              Entry Requirements
            </h3>
            <div className="flex items-center gap-2 text-emerald-500">
              <CheckCircle2 className="w-5 h-5" />
              <span className="text-sm">Complete 3 warm-up problems</span>
            </div>
          </div>
        </motion.div>

        {/* Enter Button */}
        <motion.button
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          onClick={handleEnterBattle}
          disabled={isOnCooldown}
          whileHover={{ scale: isOnCooldown ? 1 : 1.02 }}
          whileTap={{ scale: isOnCooldown ? 1 : 0.98 }}
          className={`w-full py-5 rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-3 ${
            isOnCooldown
              ? "bg-zinc-800 text-zinc-600 cursor-not-allowed"
              : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg hover:shadow-xl hover:shadow-indigo-500/20"
          }`}
        >
          {isOnCooldown ? (
            <>
              <Lock className="w-5 h-5" />
              Battle Locked
            </>
          ) : (
            <>
              Enter Boss Battle
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </motion.button>
      </div>

      {/* Warning Modal */}
      {showWarningModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-6"
          onClick={() => setShowWarningModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", duration: 0.5 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-zinc-900 border border-amber-600/50 rounded-xl p-8 max-w-md w-full shadow-2xl"
          >
            <div className="text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-amber-600/10 border-2 border-amber-600 flex items-center justify-center mx-auto">
                <AlertTriangle className="w-8 h-8 text-amber-500" />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-white">Ready to Begin?</h3>
                <p className="text-zinc-400 leading-relaxed">
                  Once you enter, the <span className="text-white font-semibold">45-minute timer</span> will start immediately.
                  There is <span className="text-white font-semibold">no pausing</span>.
                  <br /><br />
                  Are you ready to face the boss?
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowWarningModal(false)}
                  className="flex-1 px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmStart}
                  className="flex-1 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold transition-colors shadow-lg shadow-indigo-600/20"
                >
                  Start Battle
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}
