import { LucideIcon } from "lucide-react";

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  badge,
  accent = "violet",
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  badge?: string;
  accent?: "violet" | "mint" | "amber";
}) {
  const accentClass = {
    violet: "text-violet-400 bg-violet-500/10",
    mint: "text-mint bg-mint/10",
    amber: "text-amber bg-amber/10",
  }[accent];

  return (
    <div className="card card-hover group relative p-6 flex flex-col gap-4">
      {badge && (
        <span className="absolute top-5 right-5 font-mono text-[10px] uppercase tracking-wide text-amber border border-amber/30 rounded-full px-2 py-1">
          {badge}
        </span>
      )}
      <div
        className={`w-11 h-11 rounded-xl flex items-center justify-center ${accentClass} transition-transform duration-300 group-hover:scale-110`}
      >
        <Icon className="w-5 h-5" strokeWidth={2} />
      </div>
      <div className="flex flex-col gap-1.5">
        <h3 className="font-display font-semibold text-lg">{title}</h3>
        <p className="text-muted text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
