import { Code2, Github, Linkedin, LineChart, Users2, Sparkles } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import FeatureCard from "./ui/FeatureCard";

const FEATURES = [
  {
    icon: Code2,
    title: "Daily Coding Challenges",
    description:
      "A fresh, hand-picked problem every day — sized to solve in one focused sitting, not one lost weekend.",
    accent: "violet" as const,
  },
  {
    icon: Github,
    title: "GitHub Integration",
    description:
      "Connect your account once. Every push is verified automatically and logged straight to your streak.",
    accent: "mint" as const,
  },
  {
    icon: Linkedin,
    title: "LinkedIn Growth",
    description:
      "Auto-drafted daily post templates that turn your solved problem into visible, recruiter-friendly proof.",
    accent: "violet" as const,
  },
  {
    icon: LineChart,
    title: "Progress Tracking",
    description:
      "A live dashboard of streaks, topics covered, and weak spots — so you always know what day 47 needs.",
    accent: "mint" as const,
  },
  {
    icon: Users2,
    title: "Community Learning",
    description:
      "Get unstuck in cohort threads with people on the exact same day of the exact same challenge as you.",
    accent: "violet" as const,
  },
  {
    icon: Sparkles,
    title: "AI Study Coach",
    description:
      "A coach that reads your streak data and tells you exactly what to revise before you fall behind.",
    accent: "amber" as const,
    badge: "Coming Soon",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 sm:py-28">
      <div className="section flex flex-col gap-12">
        <SectionHeading
          eyebrow="What you get"
          title="Everything that keeps a streak alive"
          description="Not another problem archive. A system built around the habit — practice, proof, and people who won't let you skip a day."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
