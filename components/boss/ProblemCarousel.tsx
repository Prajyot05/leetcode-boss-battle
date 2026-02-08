"use client";

import { useBossStore } from "@/lib/stores/useBossStore";
import { MOCK_PROBLEMS } from "@/lib/data/mockProblems";
import { ProblemInterface } from "./ProblemInterface";
import { Lock, CheckCircle2, Circle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { SubmissionModal } from "./SubmissionModal";

export function ProblemCarousel() {
  const currentProblemIndex = useBossStore((state) => state.currentProblemIndex);
  const problemStatuses = useBossStore((state) => state.problemStatuses);
  const selectProblem = useBossStore((state) => state.selectProblem);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionCode, setSubmissionCode] = useState("");
  const [showSubmissionModal, setShowSubmissionModal] = useState(false);

  const currentProblem = MOCK_PROBLEMS[currentProblemIndex];
  const currentStatus = problemStatuses[currentProblemIndex];

  const handleSubmit = (code: string) => {
    setSubmissionCode(code);
    setIsSubmitting(true);
    setShowSubmissionModal(true);
  };

  const handleCloseModal = () => {
    setShowSubmissionModal(false);
    setIsSubmitting(false);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Tab Navigation */}
      <div className="flex gap-4 mb-6 border-b border-slate-800 pb-4">
        {MOCK_PROBLEMS.map((problem, index) => {
          const status = problemStatuses[index];
          const isLocked = status === "LOCKED";
          const isConquered = status === "CONQUERED";
          const isActive = currentProblemIndex === index;

          return (
            <button
              key={problem.id}
              onClick={() => !isLocked && selectProblem(index)}
              disabled={isLocked}
              className={cn(
                "flex items-center gap-3 px-6 py-3 rounded-xl border transition-all relative",
                isActive
                  ? "border-indigo-500 bg-indigo-500/10 shadow-lg"
                  : isLocked
                  ? "border-slate-800 bg-slate-900/30 cursor-not-allowed opacity-50"
                  : "border-slate-700 bg-slate-900/50 hover:border-indigo-500/50 hover:bg-slate-800/50"
              )}
            >
              {/* Status Icon */}
              <div className="relative">
                {isLocked ? (
                  <Lock className="w-4 h-4 text-slate-500" />
                ) : isConquered ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-400" />
                )}
              </div>

              {/* Problem Info */}
              <div className="flex flex-col items-start">
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "font-bold",
                      isActive
                        ? "text-indigo-500"
                        : isLocked
                        ? "text-slate-500"
                        : "text-white"
                    )}
                  >
                    Problem {problem.id}
                  </span>
                  <span
                    className={cn(
                      "text-xs px-2 py-0.5 rounded-full border",
                      problem.difficulty === "Easy"
                        ? "border-emerald-500/50 text-emerald-500"
                        : problem.difficulty === "Medium"
                        ? "border-amber-500/50 text-amber-500"
                        : "border-rose-500/50 text-rose-500"
                    )}
                  >
                    {problem.difficulty}
                  </span>
                </div>
                <span className="text-xs text-slate-400 max-w-[150px] truncate">
                  {problem.title}
                </span>
              </div>

              {/* Active Indicator */}
              {isActive && (
                <motion.div
                  layoutId="active-tab"
                  className="absolute inset-0 rounded-xl border-2 border-indigo-500 shadow-lg"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Problem Content */}
      <div className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentProblemIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            <ProblemInterface
              problem={currentProblem}
              status={currentStatus}
              onSubmit={handleSubmit}
              isSubmitting={isSubmitting}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Submission Modal */}
      {showSubmissionModal && (
        <SubmissionModal
          code={submissionCode}
          problemId={currentProblem.id}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}
