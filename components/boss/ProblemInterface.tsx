"use client";

import { useState } from "react";
import type { BossProblem, ProblemStatus } from "@/types/boss";
import { ChevronDown, ChevronUp, Zap, Lock, CheckCircle2, XCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface ProblemInterfaceProps {
  problem: BossProblem;
  status: ProblemStatus;
  onSubmit: (code: string) => void;
  isSubmitting: boolean;
}

export function ProblemInterface({
  problem,
  status,
  onSubmit,
  isSubmitting,
}: ProblemInterfaceProps) {
  const [code, setCode] = useState("");
  const [showHints, setShowHints] = useState(false);

  const isLocked = status === "LOCKED";
  const isConquered = status === "CONQUERED";
  const isFailed = status === "FAILED";

  const handleSubmit = () => {
    if (code.trim() && !isLocked && !isConquered && !isSubmitting) {
      onSubmit(code);
    }
  };

  const difficultyColors = {
    Easy: "text-emerald-500 border-emerald-500",
    Medium: "text-amber-500 border-amber-500",
    Hard: "text-rose-500 border-rose-500",
  };

  return (
    <div className="h-full flex flex-col lg:flex-row gap-6">
      {/* Left: Problem Description */}
      <div className="flex-1 overflow-y-auto pr-4 space-y-6">
        {/* Header */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold text-white">{problem.title}</h2>
            <span
              className={cn(
                "px-3 py-1 text-xs font-bold rounded-full border",
                difficultyColors[problem.difficulty]
              )}
            >
              {problem.difficulty}
            </span>
          </div>
          <p className="text-slate-400 leading-relaxed whitespace-pre-wrap">
            {problem.description}
          </p>
        </div>

        {/* Examples */}
        <div className="space-y-3">
          <h3 className="text-lg font-bold text-indigo-500">Examples</h3>
          {problem.examples.map((example, i) => (
            <div
              key={i}
              className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 space-y-2"
            >
              <div>
                <span className="text-sm text-slate-400">Input:</span>
                <pre className="text-sm text-white font-mono mt-1">
                  {example.input}
                </pre>
              </div>
              <div>
                <span className="text-sm text-slate-400">Output:</span>
                <pre className="text-sm text-white font-mono mt-1">
                  {example.output}
                </pre>
              </div>
              {example.explanation && (
                <div>
                  <span className="text-sm text-slate-400">Explanation:</span>
                  <p className="text-sm text-slate-300 mt-1">
                    {example.explanation}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Constraints */}
        <div className="space-y-3">
          <h3 className="text-lg font-bold text-indigo-500">
            Constraints
          </h3>
          <ul className="space-y-2">
            {problem.constraints.map((constraint, i) => (
              <li key={i} className="text-sm text-slate-400 flex items-start gap-2">
                <span className="text-indigo-500 mt-1">•</span>
                <code className="font-mono">{constraint}</code>
              </li>
            ))}
          </ul>
        </div>

        {/* Hints (Expandable) */}
        {problem.hints && problem.hints.length > 0 && (
          <div className="space-y-3">
            <button
              onClick={() => setShowHints(!showHints)}
              className="flex items-center gap-2 text-indigo-500 hover:text-indigo-400 transition-colors"
            >
              {showHints ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
              <span className="font-bold">Hints ({problem.hints.length})</span>
            </button>
            <AnimatePresence>
              {showHints && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-2 overflow-hidden"
                >
                  {problem.hints.map((hint, i) => (
                    <div
                      key={i}
                      className="bg-indigo-500/5 border border-indigo-500/30 rounded-xl p-3"
                    >
                      <p className="text-sm text-slate-300">{hint}</p>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Right: Code Editor */}
      <div className="flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-bold text-white">Your Solution</h3>
          {isConquered && (
            <div className="flex items-center gap-2 text-emerald-500">
              <CheckCircle2 className="w-5 h-5" />
              <span className="text-sm font-bold">Conquered</span>
            </div>
          )}
          {isFailed && (
            <div className="flex items-center gap-2 text-rose-500">
              <XCircle className="w-5 h-5" />
              <span className="text-sm font-bold">Failed - Retry</span>
            </div>
          )}
        </div>

        {isLocked ? (
          <div className="flex-1 rounded-xl border-2 border-dashed border-slate-700 bg-slate-900/30 flex items-center justify-center">
            <div className="text-center space-y-3">
              <Lock className="w-12 h-12 text-slate-500 mx-auto" />
              <p className="text-slate-500 font-mono">
                Solve previous problems to unlock
              </p>
            </div>
          </div>
        ) : (
          <>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              disabled={isConquered || isSubmitting}
              placeholder="// Write your solution here...\n\nfunction solve(input) {\n  // Your code\n  return result;\n}"
              className={cn(
                "flex-1 w-full p-4 rounded-xl border bg-slate-900 font-mono text-sm text-white resize-none focus:outline-none transition-all",
                isConquered
                  ? "border-emerald-500/30 cursor-not-allowed opacity-50"
                  : "border-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              )}
              style={{
                caretColor: "#6366f1",
              }}
            />

            <motion.button
              onClick={handleSubmit}
              disabled={!code.trim() || isConquered || isSubmitting}
              whileHover={{ scale: isConquered ? 1 : 1.02 }}
              whileTap={{ scale: isConquered ? 1 : 0.98 }}
              className={cn(
                "mt-4 w-full py-4 rounded-xl font-bold text-lg tracking-wide transition-all flex items-center justify-center gap-3 shadow-lg",
                isConquered
                  ? "bg-slate-800 text-slate-500 cursor-not-allowed"
                  : "bg-gradient-to-r from-indigo-500 to-indigo-600 text-white hover:from-indigo-600 hover:to-indigo-700 hover:shadow-xl"
              )}
            >
              <Zap className="w-5 h-5" />
              {isSubmitting ? "ATTACKING..." : isConquered ? "CONQUERED" : "ATTACK"}
            </motion.button>
          </>
        )}
      </div>
    </div>
  );
}
