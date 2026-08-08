// Types for the Challenge Day page. Kept separate from the dashboard's
// types.ts since this page needs a much fuller problem spec (examples,
// constraints, checklist) than the dashboard's summary card does.

export interface ProblemExample {
  input: string;
  output: string;
  note?: string;
}

export interface ChallengeSpec {
  inputDescription: string;
  outputDescription: string;
  examples: ProblemExample[];
  constraints: string[];
}

export interface ChecklistItem {
  id: string;
  label: string;
}

export interface DayChallengeContent {
  spec: ChallengeSpec;
  checklist: ChecklistItem[];
}
