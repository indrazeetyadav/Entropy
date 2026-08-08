import DashboardHeader from "@/components/dashboard/DashboardHeader";
import LearningPathSection from "@/components/dashboard/LearningPathSection";
import RoadmapCard from "@/components/dashboard/RoadmapCard";
import LeaderboardCard from "@/components/dashboard/LeaderboardCard";
import StreakCard from "@/components/dashboard/StreakCard";
import TodayChallengeCard from "@/components/dashboard/TodayChallengeCard";
import ChallengeProgressCard from "@/components/dashboard/ChallengeProgressCard";
import OverallCompletionCard from "@/components/dashboard/OverallCompletionCard";
import StandingCard from "@/components/dashboard/StandingCard";
import RecentActivityCard from "@/components/dashboard/RecentActivityCard";
import {
  DASHBOARD_MOCK,
  LEARNING_TRACKS,
  LEARNING_PATH_MOCK,
  QUICK_STATS_MOCK,
  ROADMAP_MOCK,
  LEADERBOARD_MOCK,
} from "@/components/dashboard/mockData";

export const metadata = {
  title: "Dashboard — ABTalks",
  description: "Your 60-day coding challenge streak, progress, and daily task.",
};

export default function DashboardPage() {
  const data = DASHBOARD_MOCK;

  return (
    <main className="min-h-screen w-full overflow-x-hidden pb-16">
      <DashboardHeader profile={data.profile} />

      <div className="section pt-8 sm:pt-10 flex flex-col gap-5">
        <LearningPathSection
          tracks={LEARNING_TRACKS}
          initialPath={LEARNING_PATH_MOCK}
          quickStats={QUICK_STATS_MOCK}
          initials={data.profile.initials}
        />

        <RoadmapCard roadmap={ROADMAP_MOCK} />

        <LeaderboardCard entries={LEADERBOARD_MOCK} />

        {/* Primary: streak + today's task */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <StreakCard streak={data.streak} />
          <TodayChallengeCard challenge={data.today} />
        </div>

        {/* Progress + overall completion */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <ChallengeProgressCard progress={data.challengeProgress} />
          <OverallCompletionCard data={data.overallCompletion} />
        </div>

        {/* Standing/achievements + recent activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <StandingCard standing={data.standing} achievements={data.achievements} />
          <RecentActivityCard activity={data.recentActivity} />
        </div>
      </div>
    </main>
  );
}
