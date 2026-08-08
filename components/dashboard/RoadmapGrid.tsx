import Link from "next/link";
import { DayStatus } from "./types";

function statusFor(dayIndex: number, currentDay: number): DayStatus {
  const day = dayIndex + 1;
  if (day < currentDay) return "completed";
  if (day === currentDay) return "current";
  return "upcoming";
}

const CELL_CLASS: Record<DayStatus, string> = {
  completed:
    "bg-mint/70 backdrop-blur-sm border border-mint/40 text-ink hover:bg-mint/90",
  current:
    "bg-amber/95 backdrop-blur-sm border border-white/30 text-ink ring-2 ring-amber/40 ring-offset-2 ring-offset-ink animate-pulseGlow hover:brightness-110",
  missed: "border-2 border-dashed border-amber/50 text-amber",
  upcoming:
    "bg-white/[0.06] backdrop-blur-sm border border-white/[0.08] text-muted hover:bg-white/[0.12] hover:border-white/[0.16]",
};

export default function RoadmapGrid({
  currentDay,
  totalDays,
  href,
}: {
  currentDay: number;
  totalDays: number;
  href: string;
}) {
  return (
    <div
      className="grid grid-cols-8 sm:grid-cols-12 gap-1 sm:gap-1.5"
      role="group"
      aria-label={`60-day roadmap, day ${currentDay} of ${totalDays}`}
    >
      {Array.from({ length: totalDays }).map((_, i) => {
        const day = i + 1;
        const status = statusFor(i, currentDay);
        return (
          <Link
            key={day}
            href={href}
            aria-label={`Day ${day}: ${status}`}
            className={`aspect-square rounded-md flex items-center justify-center font-mono text-[10px] sm:text-[11px] font-medium transition-all duration-200 active:scale-90 ${CELL_CLASS[status]}`}
          >
            {day}
          </Link>
        );
      })}
    </div>
  );
}
