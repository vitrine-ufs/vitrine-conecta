import { Building2, TrendingUp, GraduationCap, Microscope } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const AUDIENCES = [
  { icon: Building2, label: "Empresas" },
  { icon: TrendingUp, label: "Investidores" },
  { icon: GraduationCap, label: "Futuros alunos" },
  { icon: Microscope, label: "Pesquisadores" },
];

export function ObjectiveSection() {
  return (
    <section
      id="objetivo"
      className="py-16 sm:py-20 bg-white border-b border-slate-200/80 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading label="Objetivo" />

        <p className="text-xl sm:text-2xl lg:text-[28px] text-slate-800 leading-snug max-w-5xl font-medium">
          Dar visibilidade ao que uma universidade produz{" "}
          <strong className="font-extrabold text-slate-950">
            (pesquisas, softwares, provas de conceito, extensão, iniciação científica e artigos)
          </strong>{" "}
          e conectar cada projeto a quem pode levá-lo adiante.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {AUDIENCES.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="inline-flex items-center gap-2 bg-slate-100 border border-slate-200/90 text-slate-800 text-xs sm:text-sm font-bold px-4 py-2 rounded-full"
            >
              <Icon className="w-4 h-4 text-secondary" />
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
