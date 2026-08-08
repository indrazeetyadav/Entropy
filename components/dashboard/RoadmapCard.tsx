import RoadmapGrid from "./RoadmapGrid";
import { RoadmapInfo } from "./types";

export default function RoadmapCard({ roadmap }: { roadmap: RoadmapInfo }) {
  return (
    <div className="glass-panel p-4 sm:p-5 flex flex-col gap-3.5">
      <div className="flex items-center justify-between">
        <span className="eyebrow">
          <span className="w-1.5 h-1.5 rounded-full bg-mint" />
          60-Day Roadmap
        </span>
        <span className="font-display font-semibold text-sm">
          {roadmap.currentDay}/{roadmap.totalDays}
        </span>
      </div>

      <RoadmapGrid
        currentDay={roadmap.currentDay}
        totalDays={roadmap.totalDays}
        href={roadmap.href}
      />

      <div className="flex items-center gap-4 pt-0.5 font-mono text-[10px] text-muted">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-[2px] bg-mint/80" /> Completed
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-[2px] bg-amber" /> Current
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-[2px] bg-white/[0.08]" /> Upcoming
        </span>
      </div>
    </div>
  );
}
