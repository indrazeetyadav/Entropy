"use client";

import { CheckCircle2, PartyPopper } from "lucide-react";

export default function CompletionCard({
  day,
  streak,
  completed,
  onComplete,
}: {
  day: number;
  streak: number;
  completed: boolean;
  onComplete: () => void;
}) {
  if (completed) {
    return (
      <div className="card p-5 sm:p-6 flex flex-col items-center text-center gap-3 border-mint/30 bg-mint/[0.04] animate-fadeUp">
        <span className="flex items-center justify-center w-12 h-12 rounded-full bg-mint/15 text-mint">
          <CheckCircle2 className="w-6 h-6" strokeWidth={2.2} />
        </span>
        <h3 className="font-display font-semibold text-xl">Day {day} Completed ✓</h3>
        <p className="text-muted text-sm leading-relaxed max-w-xs">
          Nice work. Your streak is now{" "}
          <span className="text-mint font-medium">{streak + 1} days</span> — see you tomorrow.
        </p>
      </div>
    );
  }

  return (
    <div className="card p-5 sm:p-6 flex flex-col items-center text-center gap-4">
      <span className="flex items-center justify-center w-12 h-12 rounded-full bg-violet-500/10 text-violet-400">
        <PartyPopper className="w-6 h-6" strokeWidth={2} />
      </span>
      <div className="flex flex-col gap-1">
        <h3 className="font-display font-semibold text-lg">Done for today?</h3>
        <p className="text-muted text-sm leading-relaxed max-w-xs">
          Mark the challenge complete once your solution is tested and your proof is submitted.
        </p>
      </div>
      <button type="button" onClick={onComplete} className="btn-primary w-full sm:w-fit">
        Mark Challenge Complete
      </button>
    </div>
  );
}
