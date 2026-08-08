import Link from "next/link";
import { ArrowRight, Clock, Gauge } from "lucide-react";
import { TodayChallenge } from "./types";

const DIFFICULTY_STYLES: Record<TodayChallenge["difficulty"], string> = {
  Easy: "text-mint bg-mint/10 border-mint/25",
  Medium: "text-amber bg-amber/10 border-amber/25",
  Hard: "text-red-400 bg-red-400/10 border-red-400/25",
};

export default function TodayChallengeCard({ challenge }: { challenge: TodayChallenge }) {
  return (
    <div className="glass-panel p-5 sm:p-6 flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <span className="eyebrow">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
          Today&apos;s Task · Day {challenge.day} of {challenge.totalDays}
        </span>
        <span
          className={`font-mono text-[11px] uppercase tracking-wide border rounded-full px-2.5 py-1 ${DIFFICULTY_STYLES[challenge.difficulty]}`}
        >
          {challenge.difficulty}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="font-display font-semibold text-xl sm:text-2xl leading-snug text-balance">
          {challenge.title}
        </h3>
        <p className="text-muted text-sm sm:text-[15px] leading-relaxed">
          {challenge.description}
        </p>
      </div>

      <div className="flex items-center gap-4 text-muted text-xs font-mono">
        <span className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" />
          {challenge.estimatedTime}
        </span>
        <span className="flex items-center gap-1.5">
          <Gauge className="w-3.5 h-3.5" />
          {challenge.difficulty}
        </span>
      </div>

      <Link
        href={challenge.href}
        className="btn-primary w-full sm:w-fit"
      >
        Start Challenge
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
