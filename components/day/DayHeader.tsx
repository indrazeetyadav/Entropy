import Link from "next/link";
import { ArrowLeft, Terminal, Flame } from "lucide-react";

export default function DayHeader({
  day,
  totalDays,
  streak,
}: {
  day: number;
  totalDays: number;
  streak: number;
}) {
  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="section pt-4">
        <nav className="glass flex flex-wrap items-center justify-between gap-y-2 rounded-2xl px-4 sm:px-5 py-3">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <Link
              href="/dashboard"
              aria-label="Back to dashboard"
              className="flex items-center justify-center w-9 h-9 rounded-lg glass shrink-0 text-ink2 hover:text-violet-400 hover:-translate-x-0.5 transition-all duration-200"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={2.2} />
            </Link>

            <Link href="/" className="flex items-center gap-2 min-w-0 shrink-0">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-b from-violet-400 to-violet-600 shadow-glow shrink-0">
                <Terminal className="w-4 h-4 text-white" strokeWidth={2.5} />
              </span>
              <span className="font-display font-semibold text-[17px] tracking-tight hidden sm:inline">
                AB<span className="text-violet-400">Talks</span>
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-violet-400 bg-violet-500/10 border border-violet-500/20 rounded-full px-2.5 sm:px-3 py-1.5 whitespace-nowrap">
              Day {day}/{totalDays}
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[11px] text-amber bg-amber/10 border border-amber/20 rounded-full px-2.5 sm:px-3 py-1.5 whitespace-nowrap">
              <Flame className="w-3.5 h-3.5" strokeWidth={2.2} />
              {streak}
            </span>
          </div>
        </nav>
      </div>
    </header>
  );
}
