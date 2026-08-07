import { Star } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";

const TESTIMONIALS = [
  {
    name: "Ritika Sharma",
    role: "BTech CSE, 3rd Year",
    initials: "RS",
    quote:
      "I've started DSA five times before and quit by week two. The daily streak on ABTalks is the first thing that actually stuck — I'm on day 52.",
  },
  {
    name: "Aman Verma",
    role: "BTech IT, Final Year",
    initials: "AV",
    quote:
      "The LinkedIn post drafts sound weird at first, but three recruiters messaged me during the challenge because they could see I was actually consistent.",
  },
  {
    name: "Priya Nair",
    role: "BCA, 2nd Year",
    initials: "PN",
    quote:
      "Solving alone felt pointless. Seeing my cohort's streak grid next to mine on day 30 was the push I needed to not break mine.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-28">
      <div className="section flex flex-col gap-12">
        <SectionHeading
          eyebrow="Student stories"
          title="Sixty days looks different from the inside"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="card card-hover flex flex-col gap-5 p-6">
              <div className="flex items-center gap-1 text-amber">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5" fill="currentColor" strokeWidth={0} />
                ))}
              </div>

              <p className="text-ink2 text-sm leading-relaxed">&ldquo;{t.quote}&rdquo;</p>

              <div className="flex items-center gap-3 mt-auto pt-2">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-b from-violet-400 to-violet-600 font-display text-xs font-semibold text-white shrink-0">
                  {t.initials}
                </span>
                <div>
                  <p className="font-display font-medium text-sm">{t.name}</p>
                  <p className="text-muted text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
