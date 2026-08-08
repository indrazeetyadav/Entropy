"use client";

import { useState } from "react";
import { ChevronDown, Check } from "lucide-react";
import { LearningTrack, LearningTrackId, LearningPath } from "./types";

export default function LearningPathCard({
  tracks,
  path,
  onTrackChange,
}: {
  tracks: LearningTrack[];
  path: LearningPath;
  onTrackChange: (trackId: LearningTrackId) => void;
}) {
  const [open, setOpen] = useState(false);
  const currentTrack = tracks.find((t) => t.id === path.trackId) ?? tracks[0];
  const percent = Math.round((path.completedDays / path.totalDays) * 100);
  const daysLeft = path.totalDays - path.completedDays;

  return (
    <div className="glass-panel p-5 sm:p-6 flex flex-col gap-5 relative">
      <span className="eyebrow">
        <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
        Your Learning Path
      </span>

      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-2.5 min-w-0">
          <span className="text-2xl leading-none shrink-0">{currentTrack.emoji}</span>
          <span className="font-display font-semibold text-lg truncate">
            {currentTrack.label}
          </span>
        </span>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="btn-secondary !px-3.5 !py-2 !text-[13px] shrink-0"
        >
          Change
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      <div className="flex flex-col gap-2">
        <div className="h-2.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-mint transition-all duration-700"
            style={{ width: `${percent}%` }}
          />
        </div>
        <div className="flex items-center justify-between font-mono text-xs">
          <span className="text-mint">{path.completedDays}/{path.totalDays} days completed</span>
          <span className="text-muted">{daysLeft} days left</span>
        </div>
      </div>

      {open && (
        <>
          {/* Tap-outside-to-close backdrop */}
          <button
            type="button"
            aria-label="Close track selector"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 cursor-default"
          />
          <div className="absolute left-5 right-5 sm:left-6 sm:right-6 top-[4.75rem] z-50 glass-panel-solid p-2 flex flex-col gap-1 animate-fadeUp">
            {tracks.map((track) => {
              const selected = track.id === path.trackId;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => {
                    onTrackChange(track.id);
                    setOpen(false);
                  }}
                  className={`flex items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors duration-150 ${
                    selected ? "bg-violet-500/10" : "hover:bg-white/[0.04]"
                  }`}
                >
                  <span className="text-lg leading-none shrink-0">{track.emoji}</span>
                  <span className="text-sm text-ink2 flex-1">{track.label}</span>
                  {selected && <Check className="w-4 h-4 text-violet-400 shrink-0" strokeWidth={2.5} />}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
