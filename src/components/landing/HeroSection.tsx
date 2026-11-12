import { Box, ExternalLink } from "lucide-react";
import InteractiveBrowserMockup from "@/src/components/InteractiveBrowserMockup";

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-b from-[#002855] via-[#032248] to-[#041d3d] text-white pt-12 pb-20 sm:pt-16 sm:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#00843d] flex items-center justify-center shadow-lg">
              <Box className="w-7 h-7 sm:w-8 sm:h-8 text-white stroke-[2]" />
            </div>
            <div>
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tight block leading-none">
                Vitrine <span className="text-[#52e093]">UFS</span>
              </span>
              <span className="text-xs text-slate-300 font-medium mt-1 block">
                Departamento de Computação (DCOMP) · Universidade Federal de Sergipe
              </span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08] mb-5">
            Inovação que ninguém vê
            <span className="block text-[#52e093]">
              é inovação que não existe.
            </span>
          </h1>

          <p className="text-base sm:text-xl text-slate-200 leading-relaxed max-w-3xl font-normal">
            O Vitrine UFS é o catálogo vivo de tudo que a universidade produz, e a ponte entre quem cria e quem procura.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="https://vitrinepubliufs-kohl.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#00843d] hover:bg-[#006a31] text-white font-bold text-sm px-6 py-3 rounded-xl shadow-md transition-colors"
            >
              <span>Explorar Vitrine UFS Ao Vivo</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href="#funcionalidades"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white font-semibold text-sm px-5 py-3 rounded-xl border border-white/15 transition-colors"
            >
              <span>Conhecer Funcionalidades</span>
            </a>
          </div>
        </div>

        <InteractiveBrowserMockup />
      </div>
    </section>
  );
}
