import { Trophy } from "lucide-react";
import { LeaderboardEntry } from "./types";

const RANK_STYLES = [
  "bg-amber/15 text-amber",
  "bg-white/[0.08] text-ink2",
  "bg-orange-500/15 text-orange-400",
];

export default function LeaderboardCard({ entries }: { entries: LeaderboardEntry[] }) {
  return (
    <div className="glass-panel p-5 sm:p-6 flex flex-col gap-5">
      <span className="eyebrow">
        <span className="w-1.5 h-1.5 rounded-full bg-amber" />
        Leaderboard
      </span>

      <ol className="flex flex-col gap-2">
        {entries.map((entry, i) => (
          <li
            key={entry.id}
            className={`flex items-center gap-3 rounded-xl px-3.5 py-3 transition-colors duration-200 ${
              entry.isCurrentUser
                ? "border border-violet-500/40 bg-violet-500/[0.10] backdrop-blur-sm"
                : "border border-transparent"
            }`}
          >
            <span
              className={`flex items-center justify-center w-8 h-8 rounded-lg font-display font-semibold text-sm shrink-0 ${
                RANK_STYLES[i] ?? "bg-white/[0.05] text-muted"
              }`}
            >
              {i === 0 ? <Trophy className="w-4 h-4" strokeWidth={2.2} /> : i + 1}
            </span>

            <span
              className={`flex-1 text-sm truncate ${
                entry.isCurrentUser ? "font-display font-semibold text-violet-300" : "text-ink2"
              }`}
            >
              {entry.name}
              {entry.isCurrentUser && (
                <span className="ml-2 font-mono text-[10px] uppercase tracking-wide text-violet-400 bg-violet-500/15 rounded-full px-2 py-0.5 align-middle">
                  You
                </span>
              )}
            </span>

            <span className="font-mono text-xs text-muted shrink-0">{entry.days} days</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
