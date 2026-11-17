import { DIFFERENTIALS } from "@/src/data/posterData";
import { SectionHeading } from "./SectionHeading";
import { DifferentialIcon } from "./icons";

export function DifferentialsSection() {
  return (
    <section
      id="diferenciais"
      className="py-16 sm:py-24 bg-secondary text-white scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading label="Diferenciais" light />

        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-10 max-w-3xl">
          Por que o Vitrine Conecta transforma publicações estáticas em conexões reais
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DIFFERENTIALS.map((item) => (
            <div
              key={item.number}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-7 h-7 rounded-lg bg-primary/30 border border-primary-mint/30 flex items-center justify-center">
                    <DifferentialIcon number={item.number} />
                  </span>
                  <span className="text-sm font-mono font-bold text-primary-mint">
                    {item.number}
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              <p className="text-xs text-slate-300/90 border-t border-white/10 pt-3 leading-snug">
                {item.evidence}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
