import { Flame, Sparkles } from "lucide-react";
import StreakStrip from "./StreakStrip";
import { StreakInfo } from "./types";

function motivatingMessage(count: number) {
  if (count === 0) return "Every streak starts with day one. Let's go.";
  if (count < 7) return "You're building momentum — don't break it now.";
  if (count < 30) return "12 days in and still going. This is becoming a habit.";
  return "Halfway to 60. Most people never make it this far.";
}

export default function StreakCard({ streak }: { streak: StreakInfo }) {
  const hasStreak = streak.count > 0;

  return (
    <div className="glass-panel p-5 sm:p-6 flex flex-col gap-5 relative overflow-hidden">
      {hasStreak && (
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-amber/10 blur-3xl rounded-full animate-pulseGlow" />
      )}

      <div className="flex items-center justify-between relative">
        <span className="eyebrow">
          <span className="w-1.5 h-1.5 rounded-full bg-mint" />
          Current Streak
        </span>
        {hasStreak ? (
          <Flame className="w-5 h-5 text-amber" strokeWidth={2.2} />
        ) : (
          <Sparkles className="w-5 h-5 text-violet-400" strokeWidth={2.2} />
        )}
      </div>

      <div className="flex items-baseline gap-2 relative">
        <span className="font-display font-semibold text-5xl sm:text-6xl leading-none">
          {streak.count}
        </span>
        <span className="text-muted text-base sm:text-lg font-medium">
          {streak.count === 1 ? "day streak" : "day streak"}
        </span>
      </div>

      <p className="text-sm text-ink2/90 leading-relaxed">{motivatingMessage(streak.count)}</p>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            Last 14 days
          </span>
          {!hasStreak && (
            <span className="font-mono text-[11px] text-muted">No activity yet</span>
          )}
        </div>
        <StreakStrip days={streak.last14Days} />
      </div>
    </div>
  );
}
