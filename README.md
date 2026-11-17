# Vitrine Conecta — Página Web de Apresentação do Projeto (Pôster Digital)

Aplicação web independente em **Next.js 16 (App Router) + React 19 + Tailwind CSS v4**, construída para apresentar o projeto **Vitrine Conecta (LinkPoc)** do Departamento de Computação da Universidade Federal de Sergipe (**DCOMP/UFS**).

Sincronizada visualmente com o **Banner Oficial A1** e seguindo todas as diretrizes da disciplina:
- **Logo da solução + Frase de impacto** (*"Inovação que ninguém vê é inovação que não existe."*)
- **Mockup interativo do Catálogo** (com os 3 projetos do banner, busca funcional, filtro por área e inspeção de metadados)
- **Objetivo do projeto** e públicos conectados (*Empresas, Investidores, Futuros alunos, Pesquisadores*)
- **Principais funcionalidades** (os 6 pilares do banner + rotas e detalhes reais da arquitetura)
- **Como funciona, Jornada por Perfil (RBAC) e Raio-X da Arquitetura** (Clean Architecture .NET 10 + Next.js 16)
- **Diferenciais** (`01` a `04` em destaque institucional)
- **Equipe completa:**
  - *Desenvolvedores* (Davi Lira, Derick Teles, Gabriel Batista, João Henrique, Paulo Henrique)
  - *Consultoria Técnica* (Profa. Débora, Profa. Adicinéia, Prof. Edward, Prof. Rodolfo)
  - *Especialista(s) do Domínio / POs*
- **Contato institucional** exclusivo com domínio `@dcomp.ufs.br` (`vitrineufs@dcomp.ufs.br` / `contato@dcomp.ufs.br`) e QR Code para o ambiente publicado
- **Logos oficiais da UFS e do DCOMP** (`public/logos/`)

## Como executar localmente

```bash
cd apresentacao
npm install
npm run dev
```

A página ficará disponível em **`http://localhost:3001`** (configurada na porta `3001` para não conflitar com o `frontend/` principal na porta `3000`).

## Build de produção / Deploy na Vercel

```bash
cd apresentacao
npm run build
npm run start
```

Para publicar na Vercel (como o `conhecamandacaru.vercel.app`), basta importar o repositório e definir o **Root Directory** como `apresentacao`.
