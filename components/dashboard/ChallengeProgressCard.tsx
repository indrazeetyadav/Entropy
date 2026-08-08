import ChallengeGrid from "./ChallengeGrid";
import { ChallengeProgress } from "./types";

export default function ChallengeProgressCard({ progress }: { progress: ChallengeProgress }) {
  const percent = Math.round((progress.currentDay / progress.totalDays) * 100);

  return (
    <div className="glass-panel p-5 sm:p-6 flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <span className="eyebrow">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
          Challenge Progress
        </span>
        <span className="font-display font-semibold text-sm">
          {progress.currentDay} / {progress.totalDays} days
        </span>
      </div>

      <div className="flex flex-col gap-2">
        <div className="h-2.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-mint transition-all duration-700"
            style={{ width: `${percent}%` }}
          />
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted text-xs">Day {progress.currentDay} of {progress.totalDays}</span>
          <span className="font-mono text-xs text-violet-400">{percent}% through</span>
        </div>
      </div>

      <ChallengeGrid currentDay={progress.currentDay} totalDays={progress.totalDays} />

      <div className="flex items-center gap-5 pt-1 font-mono text-[11px] text-muted">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-[2px] bg-mint/80" /> Completed
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-[2px] bg-gradient-to-b from-violet-400 to-violet-600" /> Today
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-[2px] bg-white/[0.08]" /> Upcoming
        </span>
      </div>
    </div>
  );
}
