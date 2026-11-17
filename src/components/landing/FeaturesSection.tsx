import { MAIN_FEATURES } from "@/src/data/posterData";
import { SectionHeading } from "./SectionHeading";
import { FeatureIcon } from "./icons";

export function FeaturesSection() {
  return (
    <section
      id="funcionalidades"
      className="py-16 sm:py-24 bg-bg-light scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading label="Principais Funcionalidades" />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Tudo o que um projeto acadêmico precisa para ser descoberto
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md">
            Os 6 pilares centrais do sistema combinam divulgação científica, recrutamento de equipe e governança institucional.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MAIN_FEATURES.map((feature) => (
            <article
              key={feature.id}
              className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-xs hover:shadow-md hover:border-primary/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="mb-4">
                  <div className="w-11 h-11 rounded-xl bg-primary-subtle flex items-center justify-center">
                    <FeatureIcon id={feature.id} />
                  </div>
                </div>

                <h3 className="text-lg font-extrabold text-slate-900 mb-1.5">
                  {feature.title}
                </h3>
                <p className="text-sm font-medium text-slate-700 mb-3">
                  {feature.bannerCopy}
                </p>
                <p className="text-xs text-slate-500 leading-relaxed border-t border-slate-100 pt-3">
                  {feature.technicalDetail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
