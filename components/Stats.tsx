import { Users, CalendarDays, Smile, Braces } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";

const STATS = [
  { icon: Users, value: "10,000+", label: "Students challenged" },
  { icon: CalendarDays, value: "60-Day", label: "Structured sprint" },
  { icon: Smile, value: "95%", label: "Completion satisfaction" },
  { icon: Braces, value: "500+", label: "Coding problems" },
];

export default function Stats() {
  return (
    <section className="py-20 sm:py-28">
      <div className="section flex flex-col gap-12">
        <SectionHeading
          eyebrow="Why ABTalks"
          title="Numbers that come from finishing, not just starting"
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="card card-hover flex flex-col items-center text-center gap-3 px-4 py-8"
            >
              <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-violet-500/10 text-violet-400">
                <stat.icon className="w-5 h-5" strokeWidth={2} />
              </span>
              <span className="font-display font-semibold text-2xl sm:text-3xl">
                {stat.value}
              </span>
              <span className="text-muted text-xs sm:text-sm leading-snug">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
