import { CheckCircle2, Github, Linkedin, XCircle } from "lucide-react";
import { ActivityItem, ActivityType } from "./types";

const ACTIVITY_STYLE: Record<ActivityType, { icon: typeof CheckCircle2; classes: string }> = {
  day_completed: { icon: CheckCircle2, classes: "bg-mint/10 text-mint" },
  github: { icon: Github, classes: "bg-violet-500/10 text-violet-400" },
  linkedin: { icon: Linkedin, classes: "bg-violet-500/10 text-violet-400" },
  missed: { icon: XCircle, classes: "bg-amber/10 text-amber" },
};

export default function RecentActivityCard({ activity }: { activity: ActivityItem[] }) {
  return (
    <div className="glass-panel p-5 sm:p-6 flex flex-col gap-5">
      <span className="eyebrow">
        <span className="w-1.5 h-1.5 rounded-full bg-mint" />
        Recent Activity
      </span>

      {activity.length === 0 ? (
        <p className="text-muted text-sm py-6 text-center">
          No activity yet — complete today&apos;s challenge to get started.
        </p>
      ) : (
        <ol className="flex flex-col">
          {activity.map((item, i) => {
            const { icon: Icon, classes } = ACTIVITY_STYLE[item.type];
            const isLast = i === activity.length - 1;
            return (
              <li key={item.id} className="flex gap-3.5">
                <div className="flex flex-col items-center">
                  <span
                    className={`flex items-center justify-center w-8 h-8 rounded-lg shrink-0 ${classes}`}
                  >
                    <Icon className="w-4 h-4" strokeWidth={2} />
                  </span>
                  {!isLast && <span className="w-px flex-1 bg-border my-1.5" />}
                </div>
                <div className={`flex flex-col ${isLast ? "" : "pb-5"}`}>
                  <p className="text-sm text-ink2 leading-snug">{item.title}</p>
                  <p className="text-muted text-xs font-mono mt-0.5">{item.timestamp}</p>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
