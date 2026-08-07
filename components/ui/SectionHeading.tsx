export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  return (
    <div
      className={`flex flex-col gap-4 ${
        align === "center" ? "items-center text-center" : "items-start text-left"
      } max-w-2xl ${align === "center" ? "mx-auto" : ""}`}
    >
      <span className="eyebrow">
        <span className="w-1.5 h-1.5 rounded-full bg-mint" />
        {eyebrow}
      </span>
      <h2 className="font-display font-semibold text-3xl sm:text-4xl leading-[1.15] text-balance">
        {title}
      </h2>
      {description && (
        <p className="text-muted text-base sm:text-lg leading-relaxed text-balance">
          {description}
        </p>
      )}
    </div>
  );
}
