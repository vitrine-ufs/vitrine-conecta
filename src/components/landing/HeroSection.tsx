import { Box, ExternalLink } from "lucide-react";
import InteractiveBrowserMockup from "@/src/components/InteractiveBrowserMockup";

export function HeroSection() {
  return (
    <section className="relative bg-linear-to-b from-secondary via-[#032248] to-secondary-deep text-white pt-12 pb-20 sm:pt-16 sm:pb-28 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(82,224,147,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(82,224,147,0.08)_1px,transparent_1px)] bg-size-[40px_40px] mask-[radial-gradient(ellipse_80%_70%_at_50%_40%,#000_60%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-2xl h-112 rounded-full bg-primary/45 blur-[130px] animate-pulse"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-1/4 w-lg h-88 rounded-full bg-primary-mint/20 blur-[140px] animate-pulse"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-primary flex items-center justify-center shadow-lg">
              <Box className="w-7 h-7 sm:w-8 sm:h-8 text-white stroke-2" />
            </div>
            <div>
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tight block leading-none">
                Vitrine <span className="text-primary-mint">Conecta</span>
              </span>
              <span className="text-xs text-slate-300 font-medium mt-1 block">
                Departamento de Computação (DCOMP) · Universidade Federal de Sergipe
              </span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08] mb-5">
            Inovação que ninguém vê
            <span className="block text-primary-mint">
              é inovação que não existe.
            </span>
          </h1>

          <p className="text-base sm:text-xl text-slate-200 leading-relaxed max-w-3xl font-normal">
            O Vitrine Conecta é o catálogo vivo de tudo que uma universidade produz, e a ponte entre quem cria e quem procura.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="https://vitrinepubliufs-kohl.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white font-bold text-sm px-6 py-3 rounded-xl shadow-md transition-colors"
            >
              <span>Explorar Vitrine Conecta</span>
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
