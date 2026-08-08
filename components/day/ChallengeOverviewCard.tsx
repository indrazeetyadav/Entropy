import { Clock, Gauge } from "lucide-react";

const DIFFICULTY_STYLES: Record<string, string> = {
  Easy: "text-mint bg-mint/10 border-mint/25",
  Medium: "text-amber bg-amber/10 border-amber/25",
  Hard: "text-red-400 bg-red-400/10 border-red-400/25",
};

export default function ChallengeOverviewCard({
  day,
  totalDays,
  title,
  difficulty,
  estimatedTime,
  description,
}: {
  day: number;
  totalDays: number;
  title: string;
  difficulty: string;
  estimatedTime: string;
  description: string;
}) {
  return (
    <div className="card p-5 sm:p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="eyebrow">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
          Day {day} of {totalDays}
        </span>
        <span
          className={`font-mono text-[11px] uppercase tracking-wide border rounded-full px-2.5 py-1 shrink-0 ${
            DIFFICULTY_STYLES[difficulty] ?? DIFFICULTY_STYLES.Medium
          }`}
        >
          {difficulty}
        </span>
      </div>

      <h1 className="font-display font-semibold text-2xl sm:text-3xl leading-snug text-balance">
        {title}
      </h1>

      <p className="text-muted text-sm sm:text-[15px] leading-relaxed">{description}</p>

      <div className="flex items-center gap-4 pt-1 text-muted text-xs font-mono">
        <span className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" />
          {estimatedTime}
        </span>
        <span className="flex items-center gap-1.5">
          <Gauge className="w-3.5 h-3.5" />
          {difficulty}
        </span>
      </div>
    </div>
  );
}
