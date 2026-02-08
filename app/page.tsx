import Link from "next/link";
import { Swords, Zap, Trophy, Target, Clock, Shield } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950">
      <div className="gradient-mesh min-h-screen">
        <main className="flex min-h-screen flex-col items-center justify-center px-6 py-16">
          <div className="max-w-6xl w-full space-y-16 text-center">
            {/* Hero Section */}
            <div className="space-y-6 animate-[slideDown_0.6s_ease-out]">
              <h1 className="text-6xl md:text-7xl font-bold text-white tracking-tight">
                Repovive Ascent
              </h1>
              <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto font-light">
                Gamified competitive programming ladder
              </p>
              <p className="text-slate-500 max-w-xl mx-auto">
                Master algorithms through strategic boss battles and climb the ranks
              </p>
            </div>

            {/* Main CTA */}
            <div className="space-y-4 animate-[slideUp_0.6s_ease-out_0.2s_both]">
              <Link
                href="/ascent/boss"
                className="group inline-flex items-center gap-3 px-8 py-4 rounded-xl font-semibold text-lg bg-indigo-600 text-white hover:bg-indigo-500 transition-all duration-200 shadow-lg shadow-indigo-600/20 hover:shadow-xl hover:shadow-indigo-600/30 hover:-translate-y-0.5"
              >
                <Swords className="w-5 h-5" />
                <span>Enter Boss Battle</span>
                <Zap className="w-5 h-5" />
              </Link>
              <p className="text-sm text-slate-500">
                Graph Theory Golem • 45 min • 3 problems
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto animate-[fadeIn_0.8s_ease-out_0.4s_both]">
              <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 space-y-3 hover:border-slate-700 hover:bg-slate-900/70 transition-all">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                  <Target className="w-6 h-6 text-indigo-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">Boss Battles</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Face algorithmic challenges in timed combat scenarios with progressive difficulty
                </p>
              </div>

              <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 space-y-3 hover:border-slate-700 hover:bg-slate-900/70 transition-all">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">Earn Rewards</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Collect achievements and badges as you progress through the competitive ladder
                </p>
              </div>

              <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 space-y-3 hover:border-slate-700 hover:bg-slate-900/70 transition-all">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-amber-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">Strategic Gameplay</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Manage time wisely and choose your approach to defeat challenging bosses
                </p>
              </div>
            </div>

            {/* Stats Bar */}
            <div className="flex items-center justify-center gap-8 text-sm text-slate-500 animate-[fadeIn_1s_ease-out_0.6s_both]">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                <span>Next.js 14</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-slate-700" />
              <div className="flex items-center gap-2">
                <span>Zustand State</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-slate-700" />
              <div className="flex items-center gap-2">
                <span>Framer Motion</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
