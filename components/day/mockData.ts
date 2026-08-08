import { DayChallengeContent } from "./types";

// The title/difficulty/time/description for Day 12 already live in
// components/dashboard/mockData.ts (DASHBOARD_MOCK.today) — this page
// imports that directly so the dashboard and challenge page never drift
// out of sync. This file only adds the extra detail the dashboard's
// summary card doesn't need: the full spec and today's checklist.
export const DAY_12_CONTENT: DayChallengeContent = {
  spec: {
    inputDescription:
      "An integer array nums of unique elements, originally sorted in ascending order, then rotated between 1 and n times at an unknown pivot.",
    outputDescription:
      "Return the single minimum element in the array.",
    examples: [
      {
        input: "nums = [4,5,6,7,0,1,2]",
        output: "0",
      },
      {
        input: "nums = [11,13,15,17]",
        output: "11",
        note: "Not rotated — the minimum is just the first element.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 5000",
      "-5000 <= nums[i] <= 5000",
      "All values in nums are unique",
      "nums was sorted ascending, then rotated 1 to n times",
    ],
  },
  checklist: [
    { id: "understand", label: "Understand the problem" },
    { id: "write", label: "Write the solution" },
    { id: "test", label: "Test the solution" },
    { id: "github", label: "Push your code to GitHub" },
    { id: "linkedin", label: "Share your progress on LinkedIn" },
  ],
};
