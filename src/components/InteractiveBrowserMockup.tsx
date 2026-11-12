"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Eye,
  Heart,
  UserCheck,
  CheckCircle2,
  Lightbulb,
  Laptop,
  GraduationCap,
  FlaskConical,
  FileText,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import {
  SHOWCASE_PROJECTS,
  KNOWLEDGE_AREAS_FILTER,
  type MockProject,
} from "@/src/data/posterData";

function ProjectTypeIcon({ type }: { type: MockProject["iconType"] }) {
  switch (type) {
    case "bulb":
      return <Lightbulb className="w-10 h-10 text-white stroke-[1.75]" />;
    case "laptop":
      return <Laptop className="w-10 h-10 text-white stroke-[1.75]" />;
    case "cap":
      return <GraduationCap className="w-10 h-10 text-white stroke-[1.75]" />;
    case "flask":
      return <FlaskConical className="w-10 h-10 text-white stroke-[1.75]" />;
    case "file":
      return <FileText className="w-10 h-10 text-white stroke-[1.75]" />;
  }
}

export default function InteractiveBrowserMockup() {
  const [searchQuery, setSearchQuery] = useState("visão computacional");
  const [selectedArea, setSelectedArea] = useState<string>("Ciências Exatas");
  const [sortBy, setSortBy] = useState<"relevant" | "views" | "likes">("relevant");
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [activeProject, setActiveProject] = useState<MockProject | null>(null);

  const visibleProjects = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    // Se estiver no estado inicial do banner ("visão computacional" + "Ciências Exatas"),
    // exibe exatamente os 3 cards canônicos do Banner A1 para fidelidade visual imediata.
    const isBannerDefault =
      normalizedQuery === "visão computacional" &&
      selectedArea === "Ciências Exatas" &&
      sortBy === "relevant";

    if (isBannerDefault) {
      return SHOWCASE_PROJECTS.slice(0, 3);
    }

    const filtered = SHOWCASE_PROJECTS.filter((project) => {
      const matchesArea =
        selectedArea === "Todas as áreas" || project.areaLabel === selectedArea;
      const matchesQuery =
        !normalizedQuery ||
        project.title.toLowerCase().includes(normalizedQuery) ||
        project.description.toLowerCase().includes(normalizedQuery) ||
        project.typeLabel.toLowerCase().includes(normalizedQuery) ||
        project.areaLabel.toLowerCase().includes(normalizedQuery);
      return matchesArea && matchesQuery;
    });

    const list = filtered.length > 0 ? filtered : SHOWCASE_PROJECTS;

    return [...list]
      .sort((a, b) => {
        if (sortBy === "views") return b.views - a.views;
        if (sortBy === "likes") return b.likes - a.likes;
        return 0;
      })
      .slice(0, 3);
  }, [searchQuery, selectedArea, sortBy]);

  const toggleLike = (id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetBannerView = () => {
    setSearchQuery("visão computacional");
    setSelectedArea("Ciências Exatas");
    setSortBy("relevant");
    setActiveProject(null);
  };

  return (
    <div className="relative mx-auto max-w-6xl">
      {/* Badge Flutuante Superior Direito (Fiel ao Banner A1) */}
      <div
        className="hidden lg:flex items-center gap-3.5 bg-white text-slate-900 rounded-2xl px-4 py-3 shadow-2xl border border-slate-200/90 absolute -right-6 top-16 z-30 max-w-xs"
        aria-label="Notificação de solicitação de vaga"
      >
        <div className="w-10 h-10 rounded-xl bg-[#002855] text-white flex items-center justify-center shrink-0">
          <UserCheck className="w-5 h-5" />
        </div>
        <div className="text-left">
          <p className="text-xs font-bold text-slate-900 leading-tight">
            Nova solicitação de vaga
          </p>
          <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
            Um aluno quer participar do seu projeto
          </p>
        </div>
      </div>

      {/* Badge Flutuante Inferior Esquerdo (Fiel ao Banner A1) */}
      <div
        className="hidden lg:flex items-center gap-3.5 bg-white text-slate-900 rounded-2xl px-4 py-3 shadow-2xl border border-slate-200/90 absolute -left-6 -bottom-5 z-30 max-w-xs"
        aria-label="Selo de orientação confirmada por ORCID"
      >
        <div className="w-10 h-10 rounded-xl bg-[#00843d] text-white flex items-center justify-center shrink-0">
          <CheckCircle2 className="w-5 h-5" />
        </div>
        <div className="text-left">
          <p className="text-xs font-bold text-slate-900 leading-tight">
            Orientação confirmada
          </p>
          <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
            Pesquisador validado por ORCID
          </p>
        </div>
      </div>

      {/* Moldura da Janela do Navegador */}
      <div className="rounded-2xl bg-white shadow-[0_28px_70px_-15px_rgba(0,0,0,0.45)] border border-white/20 overflow-hidden text-slate-900">
        {/* Barra de Título do Browser */}
        <div className="bg-slate-100 border-b border-slate-200 px-4 py-2.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-400 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-400 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" />
          </div>

          <div className="flex-1 max-w-md bg-white border border-slate-200/90 rounded-lg px-3 py-1 text-xs text-slate-500 flex items-center justify-between">
            <span className="truncate font-medium text-slate-600">
              Vitrine UFS · Catálogo
            </span>
            <button
              type="button"
              onClick={resetBannerView}
              className="text-[11px] font-semibold text-[#00843d] hover:underline ml-2 shrink-0"
              title="Restaurar filtro original do pôster"
            >
              Visão do pôster
            </button>
          </div>

          <a
            href="https://vitrinepubliufs-kohl.vercel.app/catalog"
            target="_blank"
            rel="noreferrer"
            className="text-xs font-semibold text-[#002855] hover:text-[#00843d] inline-flex items-center gap-1 transition-colors"
          >
            Abrir real <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Navbar Interna Simulada do Sistema */}
        <div className="border-b border-slate-100 px-5 sm:px-8 py-3.5 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2.5 font-extrabold text-slate-900 text-base">
            <span className="w-7 h-7 rounded-lg bg-[#00843d] text-white inline-flex items-center justify-center text-xs font-bold shadow-sm">
              V
            </span>
            <span>
              Vitrine <span className="text-[#00843d]">UFS</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-6 text-xs font-medium text-slate-500">
            <span>Início</span>
            <span className="text-[#00843d] font-bold">Catálogo</span>
            <span>Categorias</span>
            <span>Sobre</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <span className="w-7 h-7 rounded-lg bg-[#002855] text-white inline-flex items-center justify-center text-xs font-bold">
                UFS
              </span>
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] font-bold inline-flex items-center justify-center">
                3
              </span>
            </div>
          </div>
        </div>

        {/* Corpo do Catálogo Interativo */}
        <div className="p-5 sm:p-8 bg-slate-50/70 text-left">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                Catálogo de Publicações
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Pesquisas, softwares, provas de conceito, extensão e iniciação científica.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#00843d] bg-[#eaf6ef] border border-[#00843d]/20 px-2.5 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5" /> Demonstração interativa — teste os filtros abaixo
            </span>
          </div>

          {/* Barra de Busca */}
          <div className="flex flex-col sm:flex-row gap-2.5 mb-4">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                aria-label="Buscar publicação no mostruário"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por título, tecnologia, área ou orientador..."
                className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00843d] focus:border-transparent"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                if (searchQuery === "visão computacional") {
                  setSearchQuery("");
                  setSelectedArea("Todas as áreas");
                } else {
                  resetBannerView();
                }
              }}
              className="bg-[#00843d] hover:bg-[#006a31] text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors shrink-0 cursor-pointer"
            >
              Buscar
            </button>
          </div>

          {/* Pílulas de Áreas do Conhecimento + Ordenação */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-1.5 flex-wrap">
              {KNOWLEDGE_AREAS_FILTER.map((area) => {
                const isSelected = selectedArea === area;
                return (
                  <button
                    key={area}
                    type="button"
                    onClick={() => {
                      setSelectedArea(area);
                      if (area !== "Ciências Exatas" && searchQuery === "visão computacional") {
                        setSearchQuery("");
                      }
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#00843d] text-white shadow-sm"
                        : "bg-white text-slate-600 border border-slate-200 hover:border-[#00843d]/40 hover:text-slate-900"
                    }`}
                  >
                    {area}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500 shrink-0">
              <span>Ordenar:</span>
              <select
                aria-label="Ordenar projetos da demonstração"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as "relevant" | "views" | "likes")
                }
                className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#00843d]"
              >
                <option value="relevant">Mais relevantes</option>
                <option value="views">Mais visualizados</option>
                <option value="likes">Mais curtidos</option>
              </select>
            </div>
          </div>

          {/* Grid dos 3 Cards de Publicação (Idêntico ao Banner A1) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {visibleProjects.map((project, index) => {
              const isLiked = !!likedIds[project.id];
              const displayLikes = project.likes + (isLiked ? 1 : 0);

              const headerBg =
                index % 3 === 0
                  ? "bg-gradient-to-br from-[#006a31] to-[#00843d]"
                  : index % 3 === 1
                  ? "bg-gradient-to-br from-[#002855] to-[#0a3d7a]"
                  : "bg-gradient-to-br from-[#0f5c5c] to-[#137a63]";

              const badgeColors =
                project.statusTone === "danger"
                  ? "bg-red-600 text-white"
                  : project.statusTone === "success"
                  ? "bg-[#00843d] text-white"
                  : "bg-blue-600 text-white";

              return (
                <article
                  key={project.id}
                  className="bg-white rounded-xl border border-slate-200/90 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md hover:border-[#00843d]/40 transition-all"
                >
                  <div>
                    {/* Capa Ilustrada do Card */}
                    <div
                      className={`h-28 ${headerBg} flex items-center justify-center relative`}
                    >
                      <ProjectTypeIcon type={project.iconType} />
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="absolute bottom-2 right-2 bg-black/25 hover:bg-black/45 text-white text-[10px] font-medium px-2 py-0.5 rounded-md backdrop-blur-xs transition-colors cursor-pointer"
                      >
                        Inspecionar metadados
                      </button>
                    </div>

                    {/* Corpo do Card */}
                    <div className="p-4">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#00843d] truncate">
                          {project.typeLabel}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${badgeColors}`}
                        >
                          • {project.statusLabel}
                        </span>
                      </div>

                      <h3 className="text-sm font-bold text-slate-900 leading-snug mb-1.5">
                        {project.title}
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* Rodapé de Métricas do Card */}
                  <div className="px-4 py-2.5 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between text-[11px] text-slate-500">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1 font-medium">
                        <Eye className="w-3.5 h-3.5 text-slate-400" />
                        {project.views.toLocaleString("pt-BR")}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleLike(project.id)}
                        className={`inline-flex items-center gap-1 font-semibold transition-colors cursor-pointer ${
                          isLiked
                            ? "text-rose-600"
                            : "text-rose-500 hover:text-rose-600"
                        }`}
                        title="Simular curtida na publicação"
                      >
                        <Heart
                          className={`w-3.5 h-3.5 ${
                            isLiked ? "fill-rose-600" : "fill-rose-500"
                          }`}
                        />
                        {displayLikes}
                      </button>
                    </div>
                    <span className="font-medium text-slate-600 truncate">
                      {project.advisor}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Barra de Inspeção de Metadados Específicos do Projeto Selecionado */}
          {activeProject && (
            <div className="mt-4 p-4 rounded-xl bg-[#002855] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fadeIn">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#52e093] font-semibold">
                  <span>Raio-X de Metadados ({activeProject.typeCode})</span>
                  <span>•</span>
                  <span>{activeProject.areaLabel}</span>
                </div>
                <p className="text-sm font-bold mt-0.5">{activeProject.title}</p>
                <p className="text-xs text-slate-200 mt-1">
                  Campos específicos salvos em <code className="font-mono bg-white/10 px-1.5 py-0.5 rounded">TypeMetadata</code>:{" "}
                  <strong>{activeProject.metadataHighlight}</strong>
                </p>
                {activeProject.vacancies && (
                  <p className="text-xs text-emerald-300 mt-1">
                    Vagas abertas para candidatura:{" "}
                    {activeProject.vacancies.join(" · ")}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="text-xs font-semibold bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg shrink-0 self-start sm:self-center cursor-pointer"
              >
                Fechar detalhe
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
