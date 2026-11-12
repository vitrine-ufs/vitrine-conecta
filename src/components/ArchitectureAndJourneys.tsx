"use client";

import { useState } from "react";
import {
  HOW_IT_WORKS_STEPS,
  ROLE_JOURNEYS,
  PUBLICATION_CATEGORIES,
} from "@/src/data/posterData";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Clock,
  FileCheck,
  Users,
  Layers,
  Database,
  Server,
  Globe,
} from "lucide-react";

export default function ArchitectureAndJourneys() {
  const [activeRole, setActiveRole] = useState(ROLE_JOURNEYS[0].role);
  const [selectedCategory, setSelectedCategory] = useState(
    PUBLICATION_CATEGORIES[0].code
  );

  const currentRole =
    ROLE_JOURNEYS.find((item) => item.role === activeRole) ?? ROLE_JOURNEYS[0];

  const currentCategory =
    PUBLICATION_CATEGORIES.find((cat) => cat.code === selectedCategory) ??
    PUBLICATION_CATEGORIES[0];

  return (
    <div className="space-y-20">
      {/* 1. COMO FUNCIONA — Os 4 passos lineares exatos do Banner A1 */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <span className="w-6 h-0.5 bg-[#00843d] inline-block" />
          <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#00843d]">
            Como funciona
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-8">
          Da descoberta no catálogo à colaboração ativa em 4 passos
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-stretch">
          {HOW_IT_WORKS_STEPS.map((item, idx) => (
            <div key={item.step} className="relative flex items-stretch">
              <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs flex flex-col justify-between w-full">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="w-8 h-8 rounded-full bg-[#00843d] text-white font-extrabold text-sm inline-flex items-center justify-center shadow-xs">
                      {item.step}
                    </span>
                    {idx < HOW_IT_WORKS_STEPS.length - 1 && (
                      <ArrowRight className="hidden md:block w-4 h-4 text-slate-400" />
                    )}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-1.5">
                    {item.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. JORNADA POR PERFIL (RBAC) & CURADORIA DOCENTE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Coluna Esquerda: Seletor de Papéis do Sistema */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#00843d]">
                Visão por Perfil de Acesso (RBAC)
              </span>
              <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                O que cada ator realiza dentro da plataforma
              </h3>
            </div>
            <code className="text-xs font-mono bg-slate-100 text-[#002855] px-2.5 py-1 rounded-md font-semibold">
              {currentRole.badge}
            </code>
          </div>

          <div
            role="tablist"
            aria-label="Perfis de usuário do Vitrine UFS"
            className="flex flex-wrap gap-2 mb-6 border-b border-slate-100 pb-4"
          >
            {ROLE_JOURNEYS.map((item) => {
              const isSelected = item.role === activeRole;
              return (
                <button
                  key={item.role}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveRole(item.role)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#002855] text-white shadow-xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div>
            <h4 className="text-base sm:text-lg font-bold text-slate-900 mb-4">
              {currentRole.headline}
            </h4>
            <ul className="space-y-3">
              {currentRole.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm text-slate-600 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#00843d] shrink-0 mt-1" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Coluna Direita: Máquina de Estados da Curadoria Acadêmica */}
        <div className="lg:col-span-5 bg-[#002855] text-white rounded-2xl p-6 sm:p-8 shadow-md">
          <div className="flex items-center gap-2 text-[#52e093] text-xs font-bold uppercase tracking-wider mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Governança & Curadoria Docente</span>
          </div>
          <h3 className="text-xl font-extrabold tracking-tight mb-2">
            Fluxo de Aprovação da Publicação
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
            Nenhuma publicação criada por discente vai ao catálogo público sem a confirmação formal do professor orientador convidado.
          </p>

          <div className="space-y-3 text-xs">
            <div className="bg-white/10 border border-white/15 rounded-xl p-3.5 flex items-start gap-3">
              <Clock className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-amber-300">
                    Aguardando orientador
                  </span>
                  <span className="text-[11px] bg-amber-400/20 text-amber-200 px-2 py-0.5 rounded-full">
                    Oculto do público
                  </span>
                </div>
                <p className="text-slate-200 mt-1 leading-snug">
                  Estado inicial ao submeter projeto com orientador convidado. Dispara notificação e log auditável.
                </p>
              </div>
            </div>

            <div className="bg-white/10 border border-white/15 rounded-xl p-3.5 flex items-start gap-3">
              <FileCheck className="w-4 h-4 text-[#52e093] shrink-0 mt-0.5" />
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#52e093]">
                    Publicado
                  </span>
                  <span className="text-[11px] bg-[#00843d] text-white px-2 py-0.5 rounded-full">
                    Visível no catálogo
                  </span>
                </div>
                <p className="text-slate-200 mt-1 leading-snug">
                  Ativado automaticamente assim que todos os orientadores aceitam o convite no Painel do Professor.
                </p>
              </div>
            </div>

            <div className="bg-white/10 border border-white/15 rounded-xl p-3.5 flex items-start gap-3">
              <Users className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-sky-300">
                    Em planejamento · Em andamento
                  </span>
                  <span className="text-[11px] bg-red-500/80 text-white px-2 py-0.5 rounded-full">
                    + open_positions
                  </span>
                </div>
                <p className="text-slate-200 mt-1 leading-snug">
                  O orientador gerencia a fase atual do projeto e habilita a flag de vagas abertas para receber candidaturas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. MOSTRUÁRIO DAS 7 CATEGORIAS E METADADOS ESPECÍFICOS */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#00843d]">
              Modelagem Polimórfica de Metadados
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
              7 Tipos de Publicação com Campos Adaptativos
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md">
            Clique em uma categoria para inspecionar os metadados dinâmicos validados pelo schema da plataforma:
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 flex flex-wrap gap-2">
            {PUBLICATION_CATEGORIES.map((cat) => {
              const isSelected = cat.code === selectedCategory;
              return (
                <button
                  key={cat.code}
                  type="button"
                  onClick={() => setSelectedCategory(cat.code)}
                  className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-left transition-all cursor-pointer border ${
                    isSelected
                      ? "bg-[#eaf6ef] border-[#00843d] text-[#00843d] shadow-2xs"
                      : "bg-slate-50 border-slate-200/80 text-slate-700 hover:border-slate-300"
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5 bg-slate-50 rounded-xl border border-slate-200/80 p-5">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-sm font-extrabold text-slate-900">
                {currentCategory.name}
              </span>
              <code className="text-[11px] font-mono bg-white border border-slate-200 px-2 py-0.5 rounded text-[#002855]">
                {currentCategory.code}
              </code>
            </div>
            <p className="text-xs text-slate-600 mb-3 leading-relaxed">
              {currentCategory.summary}
            </p>
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                Campos específicos exigidos/suportados:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {currentCategory.fields.map((field) => (
                  <span
                    key={field}
                    className="text-xs font-medium bg-white border border-slate-200 text-slate-800 px-2.5 py-1 rounded-lg"
                  >
                    {field}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. RAIO-X DA ARQUITETURA DE SOFTWARE (CLEAN ARCHITECTURE + NEXT.JS 16) */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#00843d]">
              Raio-X de Engenharia de Software
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
              Arquitetura Real Construída no Repositório LinkPoc
            </h3>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-mono">
            <span className="bg-[#eaf6ef] text-[#00843d] px-3 py-1 rounded-full font-bold">
              54 Casos de Uso
            </span>
            <span className="bg-slate-100 text-[#002855] px-3 py-1 rounded-full font-bold">
              12 Controllers REST
            </span>
            <span className="bg-slate-100 text-[#002855] px-3 py-1 rounded-full font-bold">
              14 Entidades · 27 Migrations
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-xl border border-slate-200 p-5 bg-slate-50/50">
            <div className="w-9 h-9 rounded-lg bg-[#eaf6ef] text-[#00843d] flex items-center justify-center mb-3">
              <Globe className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-extrabold text-slate-900 mb-1">
              Frontend SSR & Edge Guard
            </h4>
            <p className="text-xs text-[#00843d] font-mono font-semibold mb-2">
              Next.js 16.2 · React 19 · Tailwind v4
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              Cliente fino renderizado no servidor com 13 módulos de Server Actions, validação com Zod 4, estado atômico em Jotai e proteção de rotas no Edge (<code className="font-mono">proxy.ts</code>) usando cookies <code className="font-mono">httpOnly</code> com refresh automático.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 p-5 bg-slate-50/50">
            <div className="w-9 h-9 rounded-lg bg-[#002855]/10 text-[#002855] flex items-center justify-center mb-3">
              <Server className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-extrabold text-slate-900 mb-1">
              Backend em Clean Architecture
            </h4>
            <p className="text-xs text-[#002855] font-mono font-semibold mb-2">
              .NET 10 Web API · FluentValidation · Mapster
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              Dividido em 4 camadas estritas (<code className="font-mono">Api</code>, <code className="font-mono">Application</code>, <code className="font-mono">Domain</code>, <code className="font-mono">Infrastructure</code>) + <code className="font-mono">Shared</code>. Senhas com BCrypt (custo 11), rotação de Refresh Token e testes automatizados com xUnit, Moq, Bogus e Shouldly.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 p-5 bg-slate-50/50">
            <div className="w-9 h-9 rounded-lg bg-[#eaf6ef] text-[#00843d] flex items-center justify-center mb-3">
              <Database className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-extrabold text-slate-900 mb-1">
              Persistência & Integrações
            </h4>
            <p className="text-xs text-[#00843d] font-mono font-semibold mb-2">
              PostgreSQL 16 · ORCID XML · S3/R2 · MailKit
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              EF Core 9 com Npgsql, armazenamento de capas e anexos em nuvem compatível com AWS S3 / Cloudflare R2, consulta em tempo real à API pública do ORCID e envio de e-mails transacionais via SMTP StartTLS.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
