export function SiteFooter() {
  return (
    <footer className="bg-white border-t border-slate-200 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-8">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-8">
          <a
            href="https://www.ufs.br"
            target="_blank"
            rel="noreferrer"
            title="Universidade Federal de Sergipe"
            className="opacity-95 hover:opacity-100 transition-opacity"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logos/logo-ufs.png"
              alt="Logo da Universidade Federal de Sergipe (UFS)"
              className="h-11 sm:h-12 w-auto object-contain"
            />
          </a>

          <span className="h-8 w-px bg-slate-200 hidden sm:inline-block" />

          <a
            href="https://www.dcomp.ufs.br"
            target="_blank"
            rel="noreferrer"
            title="Departamento de Computação — DCOMP/UFS"
            className="opacity-95 hover:opacity-100 transition-opacity"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logos/logo-dcomp.png"
              alt="Logo do Departamento de Computação (DCOMP/UFS)"
              className="h-11 sm:h-12 w-auto object-contain"
            />
          </a>
        </div>

        <div className="text-center sm:text-right">
          <p className="text-sm font-extrabold text-[#002855]">
            Ciência da Computação
          </p>
          <p className="text-xs text-slate-500">
            Departamento de Computação · UFS
          </p>
          <p className="text-[11px] text-slate-400 mt-1">
            Av. Marechal Rondon, s/n - Jardim Rosa Elze, São Cristóvão/SE
          </p>
        </div>
      </div>
    </footer>
  );
}
