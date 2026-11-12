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
        className={`w-6 h-0.5 inline-block ${light ? "bg-[#52e093]" : "bg-[#00843d]"}`}
      />
      <span
        className={`text-xs font-extrabold uppercase tracking-[0.14em] ${
          light ? "text-[#52e093]" : "text-[#00843d]"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
