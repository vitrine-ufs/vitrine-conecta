import { Mail, ExternalLink } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contato" className="py-16 bg-bg-light scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-primary">
              Explore e Entre em Contato
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1 mb-3">
              Pronto para conhecer projetos inovadores?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
              Acesse a versão publicada da plataforma ou fale com a coordenação do projeto pelo canal institucional do Departamento de Computação (DCOMP/UFS).
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="mailto:vitrineufs@dcomp.ufs.br"
                className="inline-flex items-center gap-2.5 bg-primary-subtle hover:bg-[#d8efe2] text-primary font-bold text-sm px-5 py-3 rounded-xl transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>vitrineufs@dcomp.ufs.br</span>
              </a>

              <a
                href="mailto:contato@dcomp.ufs.br"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 hover:text-secondary px-3 py-2"
              >
                <Mail className="w-4 h-4 text-slate-400" />
                <span>contato@dcomp.ufs.br</span>
              </a>
            </div>
          </div>

          <div className="bg-bg-light border border-slate-200/90 rounded-2xl p-5 flex items-center gap-5 self-stretch lg:self-auto">
            <div className="bg-white p-2.5 rounded-xl border border-slate-200 shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://api.qrserver.com/v1/create-qr-code/?size=120x120&color=002855&data=https%3A%2F%2Fvitrinepubliufs-kohl.vercel.app"
                alt="QR Code para acessar a plataforma Vitrine Conecta"
                width={104}
                height={104}
                className="w-24 h-24 sm:w-26 sm:h-26 rounded-lg"
              />
            </div>
            <div>
              <p className="text-base font-extrabold text-slate-900 leading-tight">
                Escaneie e<br />
                explore
              </p>
              <p className="text-xs text-slate-500 mt-1 mb-3">
                Acesse pelo celular ou navegador
              </p>
              <a
                href="https://vitrinepubliufs-kohl.vercel.app"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
              >
                <span>vitrinepubliufs-kohl.vercel.app</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
