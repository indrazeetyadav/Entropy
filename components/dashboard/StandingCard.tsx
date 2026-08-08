import { TrendingUp, Award, Github, Linkedin, Flag, Lock } from "lucide-react";
import { Achievement, StandingInfo } from "./types";

const BADGE_ICONS = [Award, Github, Linkedin, Flag];

export default function StandingCard({
  standing,
  achievements,
}: {
  standing: StandingInfo;
  achievements: Achievement[];
}) {
  return (
    <div className="glass-panel p-5 sm:p-6 flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <span className="eyebrow">
          <span className="w-1.5 h-1.5 rounded-full bg-amber" />
          Your Standing
        </span>

        <div className="flex items-center gap-4 rounded-xl bg-white/[0.04] border border-white/[0.06] backdrop-blur-sm px-4 py-4">
          <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-mint/10 text-mint shrink-0">
            <TrendingUp className="w-5 h-5" strokeWidth={2} />
          </span>
          <p className="text-sm sm:text-[15px] leading-snug">
            You&apos;re ahead of{" "}
            <span className="font-display font-semibold text-mint">
              {standing.aheadOfPercent}%
            </span>{" "}
            of students on the same challenge.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
          Achievements
        </span>
        <div className="grid grid-cols-2 gap-3">
          {achievements.map((badge, i) => {
            const Icon = BADGE_ICONS[i % BADGE_ICONS.length];
            return (
              <div
                key={badge.title}
                className={`flex flex-col gap-2.5 rounded-xl border p-3.5 transition-colors duration-300 ${
                  badge.earned
                    ? "border-violet-500/30 bg-violet-500/[0.06]"
                    : "border-border bg-white/[0.02] opacity-60"
                }`}
              >
                <span
                  className={`flex items-center justify-center w-8 h-8 rounded-lg shrink-0 ${
                    badge.earned ? "bg-violet-500/15 text-violet-400" : "bg-white/[0.05] text-muted"
                  }`}
                >
                  {badge.earned ? (
                    <Icon className="w-4 h-4" strokeWidth={2} />
                  ) : (
                    <Lock className="w-3.5 h-3.5" strokeWidth={2} />
                  )}
                </span>
                <div>
                  <p className="font-display font-medium text-[13px] leading-snug">
                    {badge.title}
                  </p>
                  <p className="text-muted text-[11px] leading-snug mt-0.5">
                    {badge.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
