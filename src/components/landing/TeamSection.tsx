import { Award, Code2, Briefcase } from "lucide-react";
import {
  DEVELOPERS_TEAM,
  TECHNICAL_CONSULTANTS,
  DOMAIN_EXPERTS_POS,
} from "@/src/data/posterData";
import { SectionHeading } from "./SectionHeading";

export function TeamSection() {
  return (
    <section
      id="equipe"
      className="py-16 sm:py-24 bg-white scroll-mt-16 border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <span className="w-6 h-0.5 bg-[#00843d] inline-block" />
            <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#00843d]">
              Equipe do Projeto · DCOMP/UFS
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Quem construiu e orientou o Vitrine UFS
          </h2>
        </div>

        <div>
          <div className="flex items-center gap-2.5 mb-6">
            <Code2 className="w-5 h-5 text-[#00843d]" />
            <h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-slate-700">
              Desenvolvedores
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {DEVELOPERS_TEAM.map((dev) => (
              <div
                key={dev.name}
                className="bg-[#f6f8fa] border border-slate-200/90 rounded-2xl p-5 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 rounded-full bg-white border-2 border-dashed border-[#00843d]/40 flex items-center justify-center text-[#002855] font-extrabold text-base mb-3 shadow-2xs">
                  {dev.initials}
                </div>
                <h4 className="text-sm font-extrabold text-slate-900 leading-snug">
                  {dev.shortName}
                </h4>
                <p className="text-[11px] text-slate-500 mt-0.5">{dev.name}</p>
                <span className="mt-2.5 text-[11px] font-semibold text-[#00843d] bg-[#eaf6ef] px-2.5 py-0.5 rounded-full">
                  {dev.role}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2.5 mb-6">
            <Award className="w-5 h-5 text-[#002855]" />
            <h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-slate-700">
              Consultoria Técnica (Professores Envolvidos)
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TECHNICAL_CONSULTANTS.map((prof) => (
              <div
                key={prof.name}
                className="bg-[#f6f8fa] border border-slate-200/90 rounded-2xl p-5 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 rounded-full bg-white border-2 border-dashed border-[#002855]/40 flex items-center justify-center text-[#002855] font-extrabold text-base mb-3 shadow-2xs">
                  {prof.initials}
                </div>
                <h4 className="text-sm font-extrabold text-slate-900">
                  {prof.shortName}
                </h4>
                <p className="text-xs text-slate-600 mt-0.5 leading-snug">
                  {prof.name}
                </p>
                <span className="mt-2.5 text-[11px] font-semibold text-[#002855] bg-[#002855]/10 px-2.5 py-0.5 rounded-full">
                  {prof.role}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2.5 mb-6">
            <Briefcase className="w-5 h-5 text-[#00843d]" />
            <h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-slate-700">
              Especialista(s) do Domínio (POs)
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {DOMAIN_EXPERTS_POS.map((po) => (
              <div
                key={po.name}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-11 h-11 rounded-full bg-[#eaf6ef] text-[#00843d] font-extrabold text-xs flex items-center justify-center shrink-0">
                      {po.initials}
                    </div>
                    <div>
                      <h4 className="text-sm font-extrabold text-slate-900 leading-tight">
                        {po.shortName}
                      </h4>
                      <span className="text-[11px] font-semibold text-[#00843d]">
                        {po.role}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {po.focus}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
