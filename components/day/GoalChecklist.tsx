"use client";

import { Check } from "lucide-react";
import { ChecklistItem } from "./types";

export default function GoalChecklist({
  items,
  checked,
  onToggle,
}: {
  items: ChecklistItem[];
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
}) {
  const doneCount = items.filter((item) => checked[item.id]).length;

  return (
    <div className="card p-5 sm:p-6 flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <span className="eyebrow">
          <span className="w-1.5 h-1.5 rounded-full bg-amber" />
          Today&apos;s Goal
        </span>
        <span className="font-mono text-xs text-muted">
          {doneCount}/{items.length}
        </span>
      </div>

      <ul className="flex flex-col gap-1">
        {items.map((item) => {
          const isChecked = !!checked[item.id];
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onToggle(item.id)}
                aria-pressed={isChecked}
                className="w-full flex items-center gap-3 rounded-xl px-3 py-3 -mx-3 text-left transition-colors duration-200 hover:bg-white/[0.03] active:scale-[0.99]"
              >
                <span
                  className={`flex items-center justify-center w-6 h-6 rounded-md border-2 shrink-0 transition-all duration-200 ${
                    isChecked
                      ? "bg-gradient-to-b from-violet-400 to-violet-600 border-violet-500"
                      : "border-border bg-white/[0.02]"
                  }`}
                >
                  {isChecked && <Check className="w-4 h-4 text-white" strokeWidth={3} />}
                </span>
                <span
                  className={`text-sm sm:text-[15px] transition-colors duration-200 ${
                    isChecked ? "text-muted line-through" : "text-ink2"
                  }`}
                >
                  {item.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
