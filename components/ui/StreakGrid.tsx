// Deterministic pseudo-random commit intensities so the grid renders
// identically on server and client (no hydration mismatch).
function seededIntensity(i: number) {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  const frac = x - Math.floor(x);
  if (frac > 0.86) return 3;
  if (frac > 0.68) return 2;
  if (frac > 0.42) return 1;
  return 0;
}

const LEVEL_CLASS: Record<number, string> = {
  0: "bg-white/[0.04]",
  1: "bg-violet-700/50",
  2: "bg-violet-500/70",
  3: "bg-mint/80",
};

export default function StreakGrid({
  cells = 60,
  className = "",
  cellClassName = "w-2.5 h-2.5",
}: {
  cells?: number;
  className?: string;
  cellClassName?: string;
}) {
  return (
    <div
      className={`grid grid-cols-10 gap-1.5 ${className}`}
      role="img"
      aria-label="60-day coding streak grid"
    >
      {Array.from({ length: cells }).map((_, i) => (
        <span
          key={i}
          className={`${cellClassName} rounded-[3px] ${LEVEL_CLASS[seededIntensity(i)]}`}
        />
      ))}
    </div>
  );
}
