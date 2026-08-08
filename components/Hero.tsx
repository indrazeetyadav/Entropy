import Link from "next/link";
import { ArrowRight, LayoutDashboard, Flame } from "lucide-react";
import Button from "./ui/Button";
import StreakGrid from "./ui/StreakGrid";

export default function Hero() {
  return (
    <section id="hero" className="relative pt-14 sm:pt-20 pb-20 overflow-hidden">
      <div className="section relative flex flex-col items-center text-center gap-7">
        <div className="eyebrow glass rounded-full px-4 py-1.5 animate-fadeUp">
          <Flame className="w-3.5 h-3.5 text-amber" />
          Day 1 of 60 starts the moment you join
        </div>

        <h1
          className="font-display font-semibold text-[2.5rem] leading-[1.08] sm:text-6xl sm:leading-[1.05] max-w-3xl text-balance animate-fadeUp"
          style={{ animationDelay: "80ms" }}
        >
          Turn <span className="text-violet-400">60 days</span> of code into a career you can prove.
        </h1>

        <p
          className="text-muted text-base sm:text-lg max-w-xl leading-relaxed text-balance animate-fadeUp"
          style={{ animationDelay: "160ms" }}
        >
          One challenge a day. One commit a day. One post a day. ABTalks turns
          scattered practice into a public, unbroken streak — the kind
          recruiters actually notice.
        </p>

        <div
          className="flex flex-col sm:flex-row items-center gap-3 pt-2 animate-fadeUp"
          style={{ animationDelay: "240ms" }}
        >
          <Button variant="primary" icon={<ArrowRight className="w-4 h-4" />}>
            Join Challenge
          </Button>
          <Link href="/dashboard" className="btn-secondary">
            Explore Dashboard
            <LayoutDashboard className="w-4 h-4" />
          </Link>
        </div>

        {/* Signature graphic: live streak grid inside a terminal-style card */}
        <div
          className="relative mt-10 w-full max-w-xl animate-fadeUp"
          style={{ animationDelay: "320ms" }}
        >
          <div className="absolute -inset-6 bg-violet-500/10 blur-3xl rounded-full animate-pulseGlow" />
          <div className="relative card p-5 sm:p-6 text-left animate-floatSlow">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
              </div>
              <span className="font-mono text-[11px] text-muted">
                ~/abtalks/streak.log
              </span>
            </div>

            <StreakGrid className="w-full justify-items-center" />

            <div className="flex items-center justify-between mt-5 pt-4 border-t border-border">
              <span className="font-mono text-xs text-mint">
                git log --streak <span className="animate-blink">▌</span>
              </span>
              <span className="font-mono text-xs text-amber flex items-center gap-1">
                <Flame className="w-3.5 h-3.5" /> 47-day streak
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
