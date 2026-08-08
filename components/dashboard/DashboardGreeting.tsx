import { Flame, Trophy, User } from "lucide-react";
import { QuickStats } from "./types";

export default function DashboardGreeting({
  quickStats,
  trackEmoji,
  trackShortLabel,
  initials,
}: {
  quickStats: QuickStats;
  trackEmoji: string;
  trackShortLabel: string;
  initials: string;
}) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-col gap-1.5 min-w-0">
          <span className="eyebrow">
            <span className="w-1.5 h-1.5 rounded-full bg-mint" />
            Student Dashboard
          </span>
          <h1 className="font-display font-semibold text-2xl sm:text-3xl text-balance">
            Welcome back, Builder 👋
          </h1>
        </div>

        <button
          type="button"
          aria-label="Profile"
          className="flex items-center justify-center w-11 h-11 rounded-full bg-gradient-to-b from-violet-400 to-violet-600 font-display text-xs font-semibold text-white shrink-0 ring-2 ring-white/[0.06] hover:-translate-y-0.5 transition-transform duration-200"
        >
          {initials || <User className="w-4 h-4" strokeWidth={2} />}
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="flex items-center gap-1.5 rounded-full glass bg-white/[0.07] shadow-card px-3.5 py-2 text-sm">
          <Flame className="w-4 h-4 text-amber" strokeWidth={2.2} />
          <span className="font-display font-semibold">{quickStats.streakDays}d</span>
          <span className="text-muted text-xs">Streak</span>
        </span>
        <span className="flex items-center gap-1.5 rounded-full glass bg-white/[0.07] shadow-card px-3.5 py-2 text-sm">
          <Trophy className="w-4 h-4 text-mint" strokeWidth={2.2} />
          <span className="font-display font-semibold">{quickStats.progressPercent}%</span>
          <span className="text-muted text-xs">Progress</span>
        </span>
        <span className="flex items-center gap-1.5 rounded-full glass bg-white/[0.07] shadow-card px-3.5 py-2 text-sm">
          <span className="text-base leading-none">{trackEmoji}</span>
          <span className="font-display font-semibold">{trackShortLabel}</span>
        </span>
      </div>
    </div>
  );
}
