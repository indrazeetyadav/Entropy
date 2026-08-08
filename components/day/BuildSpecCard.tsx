import { ArrowRight } from "lucide-react";
import { ChallengeSpec } from "./types";

export default function BuildSpecCard({ spec }: { spec: ChallengeSpec }) {
  return (
    <div className="card p-5 sm:p-6 flex flex-col gap-6">
      <span className="eyebrow">
        <span className="w-1.5 h-1.5 rounded-full bg-mint" />
        What You Need to Build
      </span>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-xl bg-white/[0.03] p-4 flex flex-col gap-1.5">
          <span className="font-mono text-[11px] uppercase tracking-wide text-violet-400">
            Input
          </span>
          <p className="text-ink2 text-sm leading-relaxed">{spec.inputDescription}</p>
        </div>
        <div className="rounded-xl bg-white/[0.03] p-4 flex flex-col gap-1.5">
          <span className="font-mono text-[11px] uppercase tracking-wide text-mint">
            Output
          </span>
          <p className="text-ink2 text-sm leading-relaxed">{spec.outputDescription}</p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
          Example{spec.examples.length > 1 ? "s" : ""}
        </span>
        <div className="flex flex-col gap-3">
          {spec.examples.map((example, i) => (
            <div key={i} className="rounded-xl border border-border bg-surface2 overflow-hidden">
              <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-border">
                <span className="w-2 h-2 rounded-full bg-white/10" />
                <span className="w-2 h-2 rounded-full bg-white/10" />
                <span className="w-2 h-2 rounded-full bg-white/10" />
                <span className="ml-2 font-mono text-[10px] text-muted">
                  example {i + 1}
                </span>
              </div>
              <div className="px-4 py-3.5 flex flex-col gap-2 font-mono text-[13px]">
                <div className="flex items-start gap-2 flex-wrap">
                  <span className="text-muted shrink-0">Input:</span>
                  <span className="text-ink2 break-all">{example.input}</span>
                </div>
                <div className="flex items-center gap-2 text-mint">
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  <span className="break-all">Output: {example.output}</span>
                </div>
                {example.note && (
                  <p className="text-muted text-[12px] font-body leading-relaxed pt-1">
                    {example.note}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
          Constraints
        </span>
        <ul className="flex flex-col gap-2">
          {spec.constraints.map((constraint) => (
            <li key={constraint} className="flex items-start gap-2.5 text-sm">
              <span className="w-1 h-1 rounded-full bg-violet-400 mt-2 shrink-0" />
              <span className="font-mono text-[12.5px] text-ink2/90 leading-relaxed break-all">
                {constraint}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
