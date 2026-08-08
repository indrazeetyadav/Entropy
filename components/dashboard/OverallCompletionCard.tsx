import { CheckCircle2, Circle, PieChart } from "lucide-react";
import { OverallCompletion } from "./types";

export default function OverallCompletionCard({ data }: { data: OverallCompletion }) {
  const percent = Math.round((data.completed / data.total) * 100);

  return (
    <div className="glass-panel p-5 sm:p-6 flex flex-col gap-5">
      <span className="eyebrow">
        <span className="w-1.5 h-1.5 rounded-full bg-mint" />
        Overall Completion
      </span>

      <div className="grid grid-cols-3 gap-3">
        <div className="flex flex-col items-center text-center gap-2 rounded-xl bg-white/[0.04] border border-white/[0.06] backdrop-blur-sm py-4 px-2">
          <CheckCircle2 className="w-[18px] h-[18px] sm:w-5 sm:h-5 text-mint" strokeWidth={2} />
          <span className="font-display font-semibold text-xl sm:text-2xl">{data.completed}</span>
          <span className="text-muted text-[11px] leading-tight">Completed</span>
        </div>
        <div className="flex flex-col items-center text-center gap-2 rounded-xl bg-white/[0.04] border border-white/[0.06] backdrop-blur-sm py-4 px-2">
          <Circle className="w-[18px] h-[18px] sm:w-5 sm:h-5 text-muted" strokeWidth={2} />
          <span className="font-display font-semibold text-xl sm:text-2xl">{data.remaining}</span>
          <span className="text-muted text-[11px] leading-tight">Remaining</span>
        </div>
        <div className="flex flex-col items-center text-center gap-2 rounded-xl bg-white/[0.04] border border-white/[0.06] backdrop-blur-sm py-4 px-2">
          <PieChart className="w-[18px] h-[18px] sm:w-5 sm:h-5 text-violet-400" strokeWidth={2} />
          <span className="font-display font-semibold text-xl sm:text-2xl">{percent}%</span>
          <span className="text-muted text-[11px] leading-tight">Complete</span>
        </div>
      </div>
    </div>
  );
}
