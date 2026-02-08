import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges class names using clsx and tailwind-merge
 * Useful for combining Tailwind classes without conflicts
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Formats time in seconds to MM:SS format
 * @param seconds - Total seconds
 * @returns Formatted string like "45:00" or "03:27"
 */
export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

/**
 * Calculates percentage progress for progress bars
 * @param current - Current value
 * @param total - Total value
 * @returns Percentage as a number between 0 and 100
 */
export function calculateProgress(current: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((current / total) * 100);
}

/**
 * Formats a timestamp to readable countdown
 * @param targetTimestamp - Unix timestamp in milliseconds
 * @returns Human-readable countdown like "11h 45m" or "23m 12s"
 */
export function formatCountdown(targetTimestamp: number): string {
  const now = Date.now();
  const diff = Math.max(0, targetTimestamp - now);
  
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  if (minutes > 0) {
    return `${minutes}m ${seconds}s`;
  }
  return `${seconds}s`;
}

/**
 * Checks if a cooldown period has expired
 */
export function isCooldownActive(cooldownUntil: number | null): boolean {
  if (!cooldownUntil) return false;
  return Date.now() < cooldownUntil;
}

/**
 * Simulates submission verdict with configurable pass rate
 * @param passRate - Probability of passing (0-1)
 * @returns true if passed, false if failed
 */
export function simulateSubmission(passRate: number = 0.7): boolean {
  return Math.random() < passRate;
}
