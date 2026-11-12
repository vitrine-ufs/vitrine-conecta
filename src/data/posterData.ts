export interface MockProject {
  id: string;
  typeLabel: string;
  typeCode: string;
  areaLabel: string;
  statusLabel: "Vagas Abertas" | "Publicado" | "Em Andamento";
  statusTone: "danger" | "success" | "info";
  title: string;
  description: string;
  views: number;
  likes: number;
  advisor: string;
  iconType: "bulb" | "laptop" | "cap" | "flask" | "file";
  metadataHighlight: string;
  vacancies?: string[];
}

export const SHOWCASE_PROJECTS: MockProject[] = [
  {
    id: "pragas-coqueiro",
    typeLabel: "Iniciação Científica / TCC",
    typeCode: "undergraduate_research",
    areaLabel: "Ciências Exatas",
    statusLabel: "Vagas Abertas",
    statusTone: "danger",
    title: "Detecção de pragas no coqueiro com visão computacional",
    description:
      "Modelo que identifica sinais de pragas em fotos de folhas tiradas pelo celular.",
    views: 1248,
    likes: 96,
    advisor: "Profa. Orientadora",
    iconType: "bulb",
    metadataHighlight: "Programa PIBIC · Bolsa CNPq · Vigência 2025–2026",
    vacancies: ["Visão Computacional (Python)", "Coleta de Campo"],
  },
  {
    id: "qualidade-agua",
    typeLabel: "Registro de Software",
    typeCode: "software_registration",
    areaLabel: "Engenharias",
    statusLabel: "Publicado",
    statusTone: "success",
    title: "Monitoramento da qualidade da água em tempo real",
    description:
      "Sensores de baixo custo e painel web para acompanhar rios e reservatórios.",
    views: 2031,
    likes: 174,
    advisor: "Prof. Orientador",
    iconType: "laptop",
    metadataHighlight: "TypeScript, C#, IoT · Licença MIT",
  },
  {
    id: "robotica-escolas",
    typeLabel: "Publicação de Extensão",
    typeCode: "extension_project",
    areaLabel: "Ciências Exatas",
    statusLabel: "Em Andamento",
    statusTone: "info",
    title: "Robótica educacional nas escolas públicas",
    description:
      "Oficinas de programação e robótica para alunos do ensino fundamental.",
    views: 864,
    likes: 58,
    advisor: "Profa. Orientadora",
    iconType: "cap",
    metadataHighlight: "Público: Ensino Fundamental · Grande Aracaju/SE",
  },
  {
    id: "diagnostico-ia",
    typeLabel: "Pesquisa Científica",
    typeCode: "scientific_research",
    areaLabel: "Ciências da Saúde",
    statusLabel: "Publicado",
    statusTone: "success",
    title: "Triagem assistida de retinopatia diabética com redes neurais",
    description:
      "Pipeline de apoio ao diagnóstico oftalmológico validado em conjunto com o Hospital Universitário.",
    views: 1590,
    likes: 142,
    advisor: "Profa. Orientadora",
    iconType: "flask",
    metadataHighlight: "DOI 10.1109/ufs.2026 · Edital CAPES/FAPITEC",
  },
  {
    id: "irrigacao-inteligente",
    typeLabel: "Publicação de POC",
    typeCode: "poc_project",
    areaLabel: "Ciências Agrárias",
    statusLabel: "Vagas Abertas",
    statusTone: "danger",
    title: "Sistema autônomo de irrigação de precisão para o semiárido",
    description:
      "Prova de conceito com telemetria LoRaWAN para otimizar o consumo hídrico em pequenos cultivos.",
    views: 940,
    likes: 77,
    advisor: "Prof. Orientador",
    iconType: "bulb",
    metadataHighlight: "Prova de Conceito · TRL 5 Validado em Ambiente Real",
    vacancies: ["Firmware Embarcado", "Dashboard Web"],
  },
  {
    id: "acervo-historico",
    typeLabel: "Artigo de Congresso",
    typeCode: "congress_article",
    areaLabel: "Ciências Humanas",
    statusLabel: "Publicado",
    statusTone: "success",
    title: "Preservação digital de acervos documentais sergipanos",
    description:
      "Indexação semântica e reconhecimento óptico aplicados a manuscritos históricos do século XIX.",
    views: 615,
    likes: 49,
    advisor: "Profa. Orientadora",
    iconType: "file",
    metadataHighlight: "SBSI 2026 · ISSN 2175-9995 · p. 1–12",
  },
];

export const KNOWLEDGE_AREAS_FILTER = [
  "Todas as áreas",
  "Ciências Exatas",
  "Engenharias",
  "Ciências da Saúde",
  "Ciências Agrárias",
  "Ciências Humanas",
] as const;

export const PUBLICATION_CATEGORIES = [
  {
    code: "poc_project",
    name: "Publicação de POC",
    summary: "Provas de conceito, protótipos funcionais e validação tecnológica.",
    fields: ["Vídeo Pitch", "Objetivo, Funcionalidades e Diferenciais", "Stack Tecnológica"],
  },
  {
    code: "scientific_research",
    name: "Pesquisa Científica",
    summary: "Investigações acadêmicas com rastreabilidade bibliográfica e fomento.",
    fields: ["DOI / ISBN", "Periódico ou Conferência", "Financiamento / Edital"],
  },
  {
    code: "software_registration",
    name: "Registro de Software",
    summary: "Sistemas, bibliotecas e aplicações produzidas nos laboratórios da UFS.",
    fields: ["Linguagens Principais", "Licença de Software (MIT, GPL, Apache)", "Anexos e Repositório"],
  },
  {
    code: "undergraduate_research",
    name: "Iniciação Científica / TCC",
    summary: "Projetos PIBIC, PIBITI, PIBID e Trabalhos de Conclusão de Curso.",
    fields: ["Programa de IC / TCC", "Início e Fim da Vigência", "Financiamento / Bolsa"],
  },
  {
    code: "extension_project",
    name: "Publicação de Extensão",
    summary: "Ações diretas da universidade junto a escolas, comunidades e órgãos públicos.",
    fields: ["Público-Alvo", "Local / Comunidade Atendida", "Período de Execução"],
  },
  {
    code: "congress_article",
    name: "Artigo de Congresso",
    summary: "Publicações apresentadas em simpósios, congressos nacionais e internacionais.",
    fields: ["Evento / Congresso", "ISSN / ISBN", "Página Inicial e Final"],
  },
  {
    code: "technical_report",
    name: "Relatório Técnico",
    summary: "Documentação formal de resultados, pareceres e arquiteturas institucionais.",
    fields: ["Instituição Emissora (ex: DCOMP/UFS)", "Número do Relatório", "Classificação de Acesso"],
  },
];

export const MAIN_FEATURES = [
  {
    id: "catalogo",
    title: "Catálogo com busca",
    bannerCopy: "Filtros por área do conhecimento e ordenação por relevância.",
    technicalDetail:
      "Busca textual por título ou nome do orientador, combinada com 7 tipos de publicação, 6 status e as 10 áreas do conhecimento do CNPq. Suporta ordenação por Mais Recentes, Mais Visualizados, Título ou descoberta Aleatória.",
    routeBadge: "GET /publications",
  },
  {
    id: "pagina-projeto",
    title: "Página do projeto",
    bannerCopy: "Objetivo, equipe, orientador, etapas e arquivos num só lugar.",
    technicalDetail:
      "Cada trabalho gera automaticamente uma Landing Page estruturada (Objetivo, Funcionalidades, Diferenciais e vídeo Pitch), galeria de documentos PDF/imagens (até 5 MB) e calendário de etapas com fotos de comprovação.",
    routeBadge: "/catalog/[id]",
  },
  {
    id: "contato-direto",
    title: "Contato direto",
    bannerCopy: "Quem visita fala com os responsáveis pelo projeto.",
    technicalDetail:
      "Perfis públicos verificados para discentes e docentes contendo e-mail institucional (@academico.ufs.br / @ufs.br), identificador ORCID validado em tempo real, Currículo Lattes, GitHub, LinkedIn e histórico de projetos.",
    routeBadge: "/users/[userId]",
  },
  {
    id: "pedido-vaga",
    title: "Pedido de vaga",
    bannerCopy: "Alunos e professores da instituição pedem para participar.",
    technicalDetail:
      "Projetos com a flag 'Vagas Abertas' listam os papéis disponíveis (ex.: Desenvolvedor, Pesquisador, Designer). Alunos candidatam-se com 1 clique e o orientador ou responsável aceita/recusa direto no painel.",
    routeBadge: "POST /publications/{id}/request",
  },
  {
    id: "engajamento",
    title: "Engajamento",
    bannerCopy: "Notificações, curtidas, comentários e visualizações.",
    technicalDetail:
      "Caixa de entrada in-app com sino de não lidas para convites e candidaturas, curtidas instantâneas, comentários de até 150 caracteres e contador de visitas com proteção anti-flood em memória por visitante.",
    routeBadge: "/api/notifications",
  },
  {
    id: "identidade-propria",
    title: "Identidade própria",
    bannerCopy: "Nome, cores, logo e contatos ajustados pelo administrador.",
    technicalDetail:
      "Motor White-Label dinâmico: o administrador altera sigla, nome da universidade, cores primária/secundária (injetadas via CSS Variables em runtime), logotipo e links oficiais sem recompilar a aplicação.",
    routeBadge: "PUT /admin/settings",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: 1,
    label: "Busque no catálogo",
    detail: "Filtre por área do CNPq, tipo de publicação, orientador ou vagas abertas sem precisar de login.",
  },
  {
    step: 2,
    label: "Abra a página do projeto",
    detail: "Conheça o objetivo, assista ao vídeo pitch, baixe anexos técnicos e veja o cronograma de etapas.",
  },
  {
    step: 3,
    label: "Peça uma vaga",
    detail: "Escolha a função desejada na equipe ou entre em contato direto com os pesquisadores responsáveis.",
  },
  {
    step: 4,
    label: "O responsável é notificado",
    detail: "O orientador e o líder recebem o alerta no sino do sistema e aprovam sua entrada na equipe.",
  },
];

export const ROLE_JOURNEYS = [
  {
    role: "student",
    label: "Estudante / Pesquisador",
    badge: "/student/dashboard",
    headline: "Monta a vitrine do projeto em minutos e recruta colegas",
    points: [
      "Submete publicações em um assistente de 6 etapas com pré-visualização da Landing Page em tempo real.",
      "Convida professores orientadores e colegas de equipe definindo o papel de cada integrante.",
      "Registra etapas e entregas no calendário do projeto com descrição e imagem comprobatória.",
      "Candidata-se a vagas abertas em laboratórios e acompanha o status das solicitações.",
    ],
  },
  {
    role: "professor",
    label: "Professor Orientador",
    badge: "/professor/dashboard",
    headline: "Garante a curadoria científica antes de qualquer projeto ir ao ar",
    points: [
      "Recebe convites de orientação na caixa de entrada dedicada: o projeto só fica público após o aceite docente.",
      "Caso um convite seja recusado, a publicação é bloqueada automaticamente (ADVISOR_REJECTED).",
      "Aprova ou recusa pedidos de vaga enviados por alunos interessados em integrar o projeto.",
      "Atualiza o ciclo de vida do trabalho entre Planejamento, Em Andamento e Vagas Abertas.",
    ],
  },
  {
    role: "external",
    label: "Empresas, Investidores e Visitantes",
    badge: "/catalog",
    headline: "Descobre talentos, softwares e pesquisas prontas para parceria",
    points: [
      "Navega pelo catálogo aberto sem barreira de cadastro ou burocracia institucional.",
      "Identifica rapidamente provas de conceito (POCs), registros de software e pesquisas com fomento.",
      "Verifica a autenticidade acadêmica dos autores via selo ORCID e vínculo institucional UFS.",
      "Conecta-se diretamente com o coordenador ou responsável técnico para transferência tecnológica.",
    ],
  },
  {
    role: "admin",
    label: "Gestão Universitária (Admin)",
    badge: "/admin/dashboard",
    headline: "Acompanha métricas de interesse e governa a plataforma",
    points: [
      "Painel executivo com total de publicações ativas, usuários, visualizações acumuladas e vagas abertas.",
      "Gerencia contas, perfis de acesso, moderação (soft-delete/restauração) e transferência de orientação.",
      "Audita eventos críticos do sistema por meio de logs estruturados com filtro temporal.",
      "Personaliza cores institucionais, logotipo, endereço e links da universidade em tempo real.",
    ],
  },
];

export const DIFFERENTIALS = [
  {
    number: "01",
    title: "Página pronta em minutos",
    description:
      "O próprio aluno ou pesquisador monta a página, sem depender de TI.",
    evidence: "Assistente visual de 6 passos com editor de Objetivo, Funcionalidades, Diferenciais e Pitch.",
  },
  {
    number: "02",
    title: "Curadoria acadêmica",
    description:
      "Todo projeto tem orientador confirmado. Identidade validada por ORCID e e-mail acadêmico.",
    evidence: "Trava automática WAITING_ADVISOR + integração XML com orcid.org + verificação SMTP 24h.",
  },
  {
    number: "03",
    title: "Feito para conectar",
    description:
      "Vagas, convites e notificações viram colaboração, não só exibição.",
    evidence: "Fluxo completo de abertura de vagas por papel, candidatura discente e aceite pelo orientador.",
  },
  {
    number: "04",
    title: "Métricas de interesse",
    description:
      "A universidade vê quais projetos e áreas atraem atenção.",
    evidence: "Contabilização de visualizações únicas, curtidas, comentários e ranking de projetos populares.",
  },
];

export interface TeamMember {
  name: string;
  shortName: string;
  role: string;
  department?: string;
  focus?: string;
  initials: string;
  photo: string;
}

export const DEVELOPERS_TEAM: TeamMember[] = [
  {
    name: "Davi Lira Santana",
    shortName: "Davi Lira",
    role: "Desenvolvedor Full-Stack",
    department: "Ciência da Computação · DCOMP/UFS",
    initials: "DL",
    photo: "/profiles/davi.webp",
  },
  {
    name: "Derick Teles Chagas",
    shortName: "Derick Teles",
    role: "Desenvolvedor Full-Stack",
    department: "Ciência da Computação · DCOMP/UFS",
    initials: "DT",
    photo: "/profiles/derick.webp",
  },
  {
    name: "Gabriel Batista Barbosa",
    shortName: "Gabriel Batista",
    role: "Desenvolvedor Full-Stack",
    department: "Ciência da Computação · DCOMP/UFS",
    initials: "GB",
    photo: "/profiles/gabriel.webp",
  },
  {
    name: "João Henrique Britto Bomfim",
    shortName: "João Henrique",
    role: "Desenvolvedor Full-Stack",
    department: "Ciência da Computação · DCOMP/UFS",
    initials: "JH",
    photo: "/profiles/joao.webp",
  },
  {
    name: "Paulo Henrique Melo Rugani de Sousa",
    shortName: "Paulo Henrique",
    role: "Desenvolvedor Full-Stack",
    department: "Ciência da Computação · DCOMP/UFS",
    initials: "PH",
    photo: "/profiles/paulo.webp",
  },
];

export const TECHNICAL_CONSULTANTS: TeamMember[] = [
  {
    name: "Profa. Dra. Débora Maria Coelho Nascimento",
    shortName: "Profa. Débora",
    role: "Docente & Coordenação da Disciplina",
    department: "DCOMP · Universidade Federal de Sergipe",
    initials: "DN",
    photo: "/profiles/debora.webp",
  },
  {
    name: "Profa. Dra. Adicinéia Aparecida de Oliveira",
    shortName: "Profa. Adicinéia",
    role: "Consultoria Técnica & Docente",
    department: "DCOMP · Universidade Federal de Sergipe",
    initials: "AO",
    photo: "/profiles/adicineia.webp",
  },
  {
    name: "Prof. Dr. Edward David Moreno Ordonez",
    shortName: "Prof. Edward",
    role: "Consultoria Técnica & Docente",
    department: "DCOMP · Universidade Federal de Sergipe",
    initials: "EM",
    photo: "/profiles/edward.webp",
  },
  {
    name: "Prof. Rodolfo Botto",
    shortName: "Prof. Rodolfo",
    role: "Consultoria Técnica",
    department: "DCOMP · Universidade Federal de Sergipe",
    initials: "RB",
    photo: "/profiles/botto.webp",
  },
];

export const DOMAIN_EXPERTS_POS: TeamMember[] = [
  {
    name: "Profa. Dra. Débora Maria Coelho Nascimento",
    shortName: "Profa. Débora",
    role: "Product Owner (PO) & Especialista do Domínio",
    focus: "Diretrizes do catálogo acadêmico, fluxos de submissão e visibilidade institucional.",
    initials: "DN",
    photo: "/profiles/debora.webp",
  },
  {
    name: "Profa. Dra. Adicinéia Aparecida de Oliveira",
    shortName: "Profa. Adicinéia",
    role: "Product Owner (PO) & Especialista do Domínio",
    focus: "Governança de projetos de pesquisa, extensão e indicadores universitários.",
    initials: "AO",
    photo: "/profiles/adicineia.webp",
  },
  {
    name: "Prof. Dr. Edward David Moreno Ordonez",
    shortName: "Prof. Edward",
    role: "Product Owner (PO) & Especialista do Domínio",
    focus: "Curadoria científica, validação por ORCID e conexão com inovação e propriedade intelectual.",
    initials: "EM",
    photo: "/profiles/edward.webp",
  },
  {
    name: "Prof. Rodolfo Botto",
    shortName: "Prof. Rodolfo",
    role: "Product Owner (PO) & Especialista do Domínio",
    focus: "Experiência de uso, validação de requisitos de negócio e homologação da plataforma.",
    initials: "RB",
    photo: "/profiles/botto.webp",
  },
];
