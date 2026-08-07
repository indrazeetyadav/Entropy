import { UserPlus, Code2, Share2, BriefcaseBusiness } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";

const STEPS = [
  {
    command: "abtalks init",
    icon: UserPlus,
    title: "Join",
    description: "Create your profile and connect GitHub + LinkedIn in under two minutes.",
  },
  {
    command: 'git commit -m "day $n"',
    icon: Code2,
    title: "Code Daily",
    description: "Solve the day's challenge and push it — the streak logs itself.",
  },
  {
    command: "git push --share",
    icon: Share2,
    title: "Share Progress",
    description: "Your solve becomes a ready-to-post LinkedIn update, drafted for you.",
  },
  {
    command: "echo $STATUS",
    icon: BriefcaseBusiness,
    title: "Become Job Ready",
    description: "Day 60 closes with a public repo, a growing network, and proof of consistency.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28">
      <div className="section flex flex-col gap-12">
        <SectionHeading
          eyebrow="The loop"
          title="Four commands. Sixty days. One habit."
          description="Every step mirrors the workflow you already know — just pointed at your career instead of a side project."
        />

        <div className="card overflow-hidden">
          <div className="flex items-center gap-1.5 px-5 py-3.5 border-b border-border">
            <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
            <span className="ml-3 font-mono text-[11px] text-muted">
              ~/abtalks/60-day-challenge
            </span>
          </div>

          <ol className="divide-y divide-border">
            {STEPS.map((step, i) => (
              <li
                key={step.title}
                className="group flex flex-col sm:flex-row sm:items-center gap-4 px-5 sm:px-6 py-6 hover:bg-white/[0.02] transition-colors duration-300"
              >
                <div className="flex items-center gap-4 sm:w-64 shrink-0">
                  <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-violet-500/10 text-violet-400 shrink-0 transition-transform duration-300 group-hover:scale-110">
                    <step.icon className="w-[18px] h-[18px]" strokeWidth={2} />
                  </span>
                  <div className="font-mono text-[13px] leading-snug">
                    <span className="text-mint">$ </span>
                    <span className="text-ink2">{step.command}</span>
                  </div>
                </div>

                <div className="sm:pl-1">
                  <h3 className="font-display font-semibold text-base mb-0.5">
                    {i + 1}. {step.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
