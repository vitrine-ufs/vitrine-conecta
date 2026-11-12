import ArchitectureAndJourneys from "@/src/components/ArchitectureAndJourneys";

export function HowItWorksSection() {
  return (
    <section
      id="como-funciona"
      className="py-16 sm:py-24 bg-[#eef2f6] border-y border-slate-200/80 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ArchitectureAndJourneys />
      </div>
    </section>
  );
}
