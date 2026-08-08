import { Flame } from "lucide-react";

export default function MotivationBanner({
  streak,
  completed,
}: {
  streak: number;
  completed: boolean;
}) {
  const message = completed
    ? `${streak + 1} days completed. You're keeping the streak alive.`
    : `${streak} days completed. Keep your streak alive.`;

  return (
    <div className="glass flex items-center gap-3 rounded-2xl px-4 sm:px-5 py-3.5">
      <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-amber/10 text-amber shrink-0">
        <Flame className="w-4 h-4" strokeWidth={2.2} />
      </span>
      <p className="text-ink2/90 text-sm leading-snug">{message}</p>
    </div>
  );
}
