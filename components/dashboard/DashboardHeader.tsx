import { Terminal, LayoutGrid } from "lucide-react";
import { StudentProfile } from "./types";

export default function DashboardHeader({ profile }: { profile: StudentProfile }) {
  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="section pt-4">
        <nav className="glass bg-white/[0.07] shadow-card flex items-center justify-between rounded-2xl px-4 sm:px-5 py-3">
          <a href="/" className="flex items-center gap-2 shrink-0">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-b from-violet-400 to-violet-600 shadow-glow">
              <Terminal className="w-4 h-4 text-white" strokeWidth={2.5} />
            </span>
            <span className="font-display font-semibold text-[17px] tracking-tight">
              AB<span className="text-violet-400">Talks</span>
            </span>
          </a>

          <div className="flex items-center gap-1.5 whitespace-nowrap font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.14em] text-violet-400 bg-violet-500/10 border border-violet-500/20 rounded-full px-2.5 sm:px-3 py-1.5 shrink-0">
            <LayoutGrid className="w-3.5 h-3.5" strokeWidth={2.5} />
            Dashboard
          </div>

          <a href="#" className="flex items-center gap-2.5 shrink-0" aria-label="Profile">
            <span className="hidden sm:flex flex-col items-end leading-tight">
              <span className="text-sm font-medium text-ink2">{profile.name}</span>
              <span className="text-[11px] text-muted">{profile.college}</span>
            </span>
            <span className="flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-b from-violet-400 to-violet-600 font-display text-xs font-semibold text-white shrink-0 ring-2 ring-white/[0.06]">
              {profile.initials}
            </span>
          </a>
        </nav>
      </div>
    </header>
  );
}
