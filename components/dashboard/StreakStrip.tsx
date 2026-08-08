import { DayStatus } from "./types";

const STYLES: Record<DayStatus, string> = {
  completed: "bg-mint/80",
  current: "bg-gradient-to-b from-violet-400 to-violet-600 ring-2 ring-violet-400/40 ring-offset-2 ring-offset-ink",
  missed: "bg-transparent border-2 border-dashed border-amber/50",
  upcoming: "bg-white/[0.05]",
};

export default function StreakStrip({ days }: { days: DayStatus[] }) {
  return (
    <div className="flex items-center gap-1.5 sm:gap-2" role="img" aria-label="Last 14 days of activity">
      {days.map((status, i) => (
        <span
          key={i}
          className={`h-6 sm:h-7 flex-1 rounded-md transition-transform duration-300 ${STYLES[status]}`}
          title={status}
        />
      ))}
    </div>
  );
}
