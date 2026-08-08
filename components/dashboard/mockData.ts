import {
  DashboardData,
  DayStatus,
  LearningTrack,
  LearningPath,
  QuickStats,
  RoadmapInfo,
  LeaderboardEntry,
} from "./types";

// Last 14 days, oldest -> today. One missed day early on (outside the
// current run) followed by the 12-day unbroken streak that's in progress
// today. This is what lets <StreakStrip> demonstrate every day state
// (missed / completed / current / upcoming) inside one realistic dataset.
const last14Days: DayStatus[] = [
  "missed",
  "completed",
  "completed",
  "completed",
  "completed",
  "completed",
  "completed",
  "completed",
  "completed",
  "completed",
  "completed",
  "completed",
  "completed",
  "current",
];

export const DASHBOARD_MOCK: DashboardData = {
  profile: {
    name: "Team Entropy",
    initials: "AM",
    college: "ABES Engineering College",
  },
  streak: {
    count: 12,
    last14Days,
  },
  today: {
    day: 12,
    totalDays: 60,
    title: "Binary Search on Answer",
    description:
      "Given a sorted rotated array, find the minimum element in O(log n) time using a modified binary search.",
    difficulty: "Medium",
    estimatedTime: "35–45 min",
    href: "/day/12",
  },
  challengeProgress: {
    currentDay: 12,
    totalDays: 60,
  },
  overallCompletion: {
    completed: 11,
    remaining: 48,
    total: 60,
  },
  standing: {
    aheadOfPercent: 78,
  },
  achievements: [
    {
      title: "7-Day Streak",
      description: "Completed a full week without missing a day",
      earned: true,
    },
    {
      title: "GitHub Committer",
      description: "Pushed proof for 10 challenges",
      earned: true,
    },
    {
      title: "LinkedIn Voice",
      description: "Shared 5 progress posts",
      earned: true,
    },
    {
      title: "Halfway Hero",
      description: "Reach day 30 of 60",
      earned: false,
    },
  ],
  recentActivity: [
    {
      id: "act-1",
      type: "day_completed",
      title: "Day 11 completed",
      timestamp: "Yesterday, 9:42 PM",
    },
    {
      id: "act-2",
      type: "github",
      title: "GitHub proof submitted for Day 11",
      timestamp: "Yesterday, 9:40 PM",
    },
    {
      id: "act-3",
      type: "linkedin",
      title: "LinkedIn post shared for Day 11",
      timestamp: "Yesterday, 9:35 PM",
    },
    {
      id: "act-4",
      type: "day_completed",
      title: "Day 10 completed",
      timestamp: "2 days ago",
    },
    {
      id: "act-5",
      type: "github",
      title: "GitHub proof submitted for Day 10",
      timestamp: "2 days ago",
    },
  ],
};

// Example of the zero-streak / empty-profile edge case that the same
// components can render — not used on the page by default, kept here so
// the shape is easy to reach for while wiring up a real backend later.
export const EMPTY_STATE_MOCK: DashboardData = {
  profile: {
    name: "New Student",
    initials: "NS",
    college: "ABES Engineering College",
  },
  streak: {
    count: 0,
    last14Days: Array(14).fill("upcoming"),
  },
  today: {
    day: 1,
    totalDays: 60,
    title: "Two Sum",
    description:
      "Find two numbers in an array that add up to a given target, in a single pass.",
    difficulty: "Easy",
    estimatedTime: "15–20 min",
    href: "/day/1",
  },
  challengeProgress: {
    currentDay: 1,
    totalDays: 60,
  },
  overallCompletion: {
    completed: 0,
    remaining: 60,
    total: 60,
  },
  standing: {
    aheadOfPercent: 0,
  },
  achievements: [
    { title: "7-Day Streak", description: "Complete a full week", earned: false },
    { title: "GitHub Committer", description: "Push proof for 10 challenges", earned: false },
    { title: "LinkedIn Voice", description: "Share 5 progress posts", earned: false },
    { title: "Halfway Hero", description: "Reach day 30 of 60", earned: false },
  ],
  recentActivity: [],
};

// --- Added for: header quick stats, learning path, 60-day roadmap, leaderboard ---
// Kept in sync with DASHBOARD_MOCK above: the student is on Day 12 of 60
// everywhere on this dashboard — 12-day streak, days 1–11 completed,
// day 12 current, days 13–60 upcoming.

export const LEARNING_TRACKS: LearningTrack[] = [
  { id: "ai-engineering", label: "AI Engineering", shortLabel: "AI", emoji: "🤖" },
  { id: "web-development", label: "Web Development", shortLabel: "Web", emoji: "🌐" },
  { id: "data-science", label: "Data Science", shortLabel: "Data", emoji: "📊" },
];

export const LEARNING_PATH_MOCK: LearningPath = {
  trackId: "ai-engineering",
  completedDays: 12,
  totalDays: 60,
};

export const QUICK_STATS_MOCK: QuickStats = {
  streakDays: 12,
  progressPercent: 20,
};

export const ROADMAP_MOCK: RoadmapInfo = {
  currentDay: 12,
  totalDays: 60,
  href: "/day/12",
};

export const LEADERBOARD_MOCK: LeaderboardEntry[] = [
  { id: "lb-1", name: "Kapil Patel", days: 42 },
  { id: "lb-2", name: "Himanshu Shishodia", days: 39 },
  { id: "lb-3", name: "Indrajeet Yadav", days: 12, isCurrentUser: true },
];
