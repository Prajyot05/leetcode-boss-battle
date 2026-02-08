"use client";

import { useEffect, useState } from "react";
import { useBossStore } from "@/lib/stores/useBossStore";
import { simulateSubmission } from "@/lib/utils";
import { Loader2, CheckCircle2, XCircle, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SubmissionModalProps {
  code: string;
  problemId: string;
  onClose: () => void;
}

type SubmissionPhase = "compiling" | "verdict";
type Verdict = "ACCEPTED" | "WRONG_ANSWER";

export function SubmissionModal({
  code,
  problemId,
  onClose,
}: SubmissionModalProps) {
  const [phase, setPhase] = useState<SubmissionPhase>("compiling");
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [forcePass, setForcePass] = useState(false);
  const submitProblem = useBossStore((state) => state.submitProblem);

  useEffect(() => {
    // Phase 1: Compiling (2 seconds)
    const compilingTimer = setTimeout(() => {
      // Determine verdict
      const passed = forcePass || simulateSubmission(0.7);
      const finalVerdict: Verdict = passed ? "ACCEPTED" : "WRONG_ANSWER";
      setVerdict(finalVerdict);
      setPhase("verdict");

      // Submit to store
      submitProblem(code, finalVerdict);

      // Auto-close after showing verdict
      setTimeout(() => {
        onClose();
      }, 3000);
    }, 2000);

    return () => clearTimeout(compilingTimer);
  }, [code, forcePass, onClose, submitProblem]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", duration: 0.5 }}
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "relative rounded-2xl p-8 max-w-md w-full mx-4 shadow-xl",
          phase === "compiling"
            ? "bg-slate-900 border border-slate-800"
            : verdict === "ACCEPTED"
            ? "bg-slate-900 border border-emerald-500"
            : "bg-slate-900 border border-rose-500"
        )}
      >
        {/* Dev Cheat Button (Top-Right, Hidden) */}
        <button
          onClick={() => setForcePass(true)}
          className="absolute top-2 right-2 opacity-0 hover:opacity-100 transition-opacity text-xs text-slate-500 hover:text-emerald-500 px-2 py-1 rounded"
          title="Dev: Force Pass"
        >
          <Sparkles className="w-3 h-3" />
        </button>

        <AnimatePresence mode="wait">
          {phase === "compiling" ? (
            <motion.div
              key="compiling"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center space-y-6"
            >
              <Loader2 className="w-16 h-16 text-indigo-500 mx-auto animate-spin" />
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-indigo-500">
                  Compiling...
                </h3>
                <p className="text-slate-400 text-sm">
                  Running test cases against the boss
                </p>
              </div>
              <div className="flex gap-2 justify-center">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 rounded-full bg-indigo-500"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          ) : verdict === "ACCEPTED" ? (
            <motion.div
              key="accepted"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="text-center space-y-6"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1, rotate: 360 }}
                transition={{ type: "spring", duration: 0.8 }}
              >
                <CheckCircle2 className="w-20 h-20 text-emerald-500 mx-auto" />
              </motion.div>
              <div className="space-y-2">
                <motion.h3
                  className="text-3xl font-bold text-emerald-500"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 0.5 }}
                >
                  ACCEPTED
                </motion.h3>
                <p className="text-slate-400">
                  Direct hit! Boss health decreased.
                </p>
              </div>
              <motion.div
                className="h-1 bg-emerald-500/20 rounded-full overflow-hidden"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
              >
                <motion.div
                  className="h-full bg-emerald-500"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="wrong"
              initial={{ opacity: 0, x: -10 }}
              animate={{
                opacity: 1,
                x: [0, -5, 5, -5, 5, 0],
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center space-y-6"
            >
              <XCircle className="w-20 h-20 text-rose-500 mx-auto" />
              <div className="space-y-2">
                <h3 className="text-3xl font-bold text-rose-500">
                  WRONG ANSWER
                </h3>
                <p className="text-slate-400">
                  The boss blocked your attack. Try again!
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
