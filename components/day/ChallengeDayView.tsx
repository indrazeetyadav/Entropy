"use client";

import { useState } from "react";
import DayHeader from "./DayHeader";
import ChallengeOverviewCard from "./ChallengeOverviewCard";
import BuildSpecCard from "./BuildSpecCard";
import GoalChecklist from "./GoalChecklist";
import ProofSubmissionCard from "./ProofSubmissionCard";
import CompletionCard from "./CompletionCard";
import MotivationBanner from "./MotivationBanner";
import { DayChallengeContent } from "./types";

interface ChallengeDayViewProps {
  day: number;
  totalDays: number;
  title: string;
  difficulty: string;
  estimatedTime: string;
  description: string;
  streak: number;
  content: DayChallengeContent;
}

export default function ChallengeDayView({
  day,
  totalDays,
  title,
  difficulty,
  estimatedTime,
  description,
  streak,
  content,
}: ChallengeDayViewProps) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [completed, setCompleted] = useState(false);

  function toggleItem(id: string) {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <main className="min-h-screen w-full overflow-x-hidden pb-16">
      <DayHeader day={day} totalDays={totalDays} streak={streak} />

      <div className="section pt-8 sm:pt-10 flex flex-col gap-5">
        <ChallengeOverviewCard
          day={day}
          totalDays={totalDays}
          title={title}
          difficulty={difficulty}
          estimatedTime={estimatedTime}
          description={description}
        />

        <BuildSpecCard spec={content.spec} />

        <GoalChecklist items={content.checklist} checked={checked} onToggle={toggleItem} />

        <ProofSubmissionCard />

        <CompletionCard
          day={day}
          streak={streak}
          completed={completed}
          onComplete={() => setCompleted(true)}
        />

        <MotivationBanner streak={streak} completed={completed} />
      </div>
    </main>
  );
}
