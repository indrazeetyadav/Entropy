// Shared types for the Student Dashboard.
// Statuses are modeled explicitly so the same components can represent
// every required edge case (no streak, active streak, a missed day,
// empty profile data) just by changing the data passed in.

export type DayStatus = "completed" | "current" | "missed" | "upcoming";

export interface StudentProfile {
  name: string;
  initials: string;
  college: string;
}

export interface StreakInfo {
  /** Length of the current unbroken streak, in days. 0 = no active streak. */
  count: number;
  /** Last 14 days, oldest first, ending on today. */
  last14Days: DayStatus[];
}

export interface TodayChallenge {
  day: number;
  totalDays: number;
  title: string;
  description: string;
  difficulty: "Easy" | "Medium" | "Hard";
  estimatedTime: string;
  href: string;
}

export interface ChallengeProgress {
  /** Which day of the 60-day calendar the student is currently on. */
  currentDay: number;
  totalDays: number;
}

export interface OverallCompletion {
  completed: number;
  remaining: number;
  total: number;
}

export interface StandingInfo {
  /** e.g. 78 -> "ahead of 78% of students" */
  aheadOfPercent: number;
}

export interface Achievement {
  title: string;
  description: string;
  earned: boolean;
}

export type ActivityType = "day_completed" | "github" | "linkedin" | "missed";

export interface ActivityItem {
  id: string;
  type: ActivityType;
  title: string;
  timestamp: string;
}

export interface DashboardData {
  profile: StudentProfile;
  streak: StreakInfo;
  today: TodayChallenge;
  challengeProgress: ChallengeProgress;
  overallCompletion: OverallCompletion;
  standing: StandingInfo;
  achievements: Achievement[];
  recentActivity: ActivityItem[];
}

// --- Added for: header quick stats, learning path, 60-day roadmap, leaderboard ---

export type LearningTrackId = "ai-engineering" | "web-development" | "data-science";

export interface LearningTrack {
  id: LearningTrackId;
  label: string;
  shortLabel: string;
  emoji: string;
}

export interface LearningPath {
  trackId: LearningTrackId;
  completedDays: number;
  totalDays: number;
}

export interface QuickStats {
  streakDays: number;
  progressPercent: number;
}

export interface RoadmapInfo {
  currentDay: number;
  totalDays: number;
  /** Every day cell links here — only one Challenge Day route exists in this app. */
  href: string;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  days: number;
  isCurrentUser?: boolean;
}
