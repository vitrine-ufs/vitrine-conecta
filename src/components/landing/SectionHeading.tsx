export function SectionHeading({
  label,
  light = false,
}: {
  label: string;
  light?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span
        className={`w-6 h-0.5 inline-block ${light ? "bg-primary-mint" : "bg-primary"}`}
      />
      <span
        className={`text-xs font-extrabold uppercase tracking-[0.14em] ${
          light ? "text-primary-mint" : "text-primary"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
