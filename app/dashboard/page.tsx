import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StreakCard from "@/components/dashboard/StreakCard";
import TodayChallengeCard from "@/components/dashboard/TodayChallengeCard";
import ChallengeProgressCard from "@/components/dashboard/ChallengeProgressCard";
import OverallCompletionCard from "@/components/dashboard/OverallCompletionCard";
import StandingCard from "@/components/dashboard/StandingCard";
import RecentActivityCard from "@/components/dashboard/RecentActivityCard";
import { DASHBOARD_MOCK } from "@/components/dashboard/mockData";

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
        <div className="flex flex-col gap-1.5">
          <h1 className="font-display font-semibold text-2xl sm:text-3xl text-balance">
            Welcome back, {data.profile.name.split(" ")[0]}
          </h1>
          <p className="text-muted text-sm sm:text-base">
            Here&apos;s where your streak stands today.
          </p>
        </div>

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
