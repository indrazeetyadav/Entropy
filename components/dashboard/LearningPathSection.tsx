"use client";

import { useState } from "react";
import DashboardGreeting from "./DashboardGreeting";
import LearningPathCard from "./LearningPathCard";
import { LearningTrack, LearningTrackId, LearningPath, QuickStats } from "./types";

export default function LearningPathSection({
  tracks,
  initialPath,
  quickStats,
  initials,
}: {
  tracks: LearningTrack[];
  initialPath: LearningPath;
  quickStats: QuickStats;
  initials: string;
}) {
  const [path, setPath] = useState<LearningPath>(initialPath);
  const currentTrack = tracks.find((t) => t.id === path.trackId) ?? tracks[0];

  return (
    <>
      <DashboardGreeting
        quickStats={quickStats}
        trackEmoji={currentTrack.emoji}
        trackShortLabel={currentTrack.shortLabel}
        initials={initials}
      />

      <LearningPathCard
        tracks={tracks}
        path={path}
        onTrackChange={(trackId) => setPath((prev) => ({ ...prev, trackId }))}
      />
    </>
  );
}
