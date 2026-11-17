import { Box, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { href: "#objetivo", label: "Objetivo" },
  { href: "#funcionalidades", label: "Principais Funcionalidades" },
  { href: "#como-funciona", label: "Como Funciona" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#equipe", label: "Equipe & POs" },
  { href: "#contato", label: "Contato" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-secondary/95 backdrop-blur-md border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#topo"
          className="flex items-center gap-3 font-extrabold text-lg sm:text-xl tracking-tight"
        >
          <span className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-white shadow-sm">
            <Box className="w-5 h-5 stroke-[2.2]" />
          </span>
          <span>
            Vitrine <span className="text-primary-mint">Conecta</span>
          </span>
        </a>

        <nav
          aria-label="Seções de apresentação do projeto"
          className="hidden lg:flex items-center gap-7 text-xs font-semibold text-slate-200"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-primary-mint transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="https://vitrinepubliufs-kohl.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-xl shadow-sm transition-colors"
          >
            <span>Acessar Sistema</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </header>
  );
}
