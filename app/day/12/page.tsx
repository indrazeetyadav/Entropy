import ChallengeDayView from "@/components/day/ChallengeDayView";
import { DAY_12_CONTENT } from "@/components/day/mockData";
import { DASHBOARD_MOCK } from "@/components/dashboard/mockData";

export const metadata = {
  title: "Day 12 — ABTalks",
  description: "Solve today's challenge, push to GitHub, and share your progress on LinkedIn.",
};

export default function Day12Page() {
  const { today, streak } = DASHBOARD_MOCK;

  return (
    <ChallengeDayView
      day={today.day}
      totalDays={today.totalDays}
      title={today.title}
      difficulty={today.difficulty}
      estimatedTime={today.estimatedTime}
      description={today.description}
      streak={streak.count}
      content={DAY_12_CONTENT}
    />
  );
}
