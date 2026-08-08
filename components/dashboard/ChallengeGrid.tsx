import { DayStatus } from "./types";

function statusFor(dayIndex: number, currentDay: number): DayStatus {
  const day = dayIndex + 1;
  if (day < currentDay) return "completed";
  if (day === currentDay) return "current";
  return "upcoming";
}

const CELL_CLASS: Record<DayStatus, string> = {
  completed: "bg-mint/80",
  current: "bg-gradient-to-b from-violet-400 to-violet-600 ring-2 ring-violet-400/50",
  missed: "border-2 border-dashed border-amber/50",
  upcoming: "bg-white/[0.05]",
};

export default function ChallengeGrid({
  currentDay,
  totalDays,
}: {
  currentDay: number;
  totalDays: number;
}) {
  return (
    <div
      className="grid grid-cols-10 sm:grid-cols-12 gap-1.5"
      role="img"
      aria-label={`Day ${currentDay} of ${totalDays} challenge calendar`}
    >
      {Array.from({ length: totalDays }).map((_, i) => (
        <span
          key={i}
          className={`aspect-square rounded-[3px] ${CELL_CLASS[statusFor(i, currentDay)]}`}
        />
      ))}
    </div>
  );
}
