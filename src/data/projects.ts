export type ProjectVisual =
  | "documentation"
  | "micromouse"
  | "birds"
  | "telemetry";

export type Project = {
  id: string;
  index: string;
  title: string;
  category: string;
  categoryKey: "software" | "embedded" | "ai" | "data";
  description: string;
  details: string;
  status: string;
  technologies: string[];
  visual: ProjectVisual;
  featured?: boolean;
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    id: "documentacao-tecnica",
    index: "01",
    title: "Plataforma de documentação técnica",
    category: "Produto & Engenharia",
    categoryKey: "software",
    description:
      "Um conceito de plataforma para analisar repositórios e tornar a documentação mais fácil de criar, organizar e manter.",
    details:
      "A proposta reúne recomendações de documentação, editor Markdown, templates, colaboração e versionamento em um fluxo integrado.",
    status: "Conceito em evolução",
    technologies: [
      "React",
      "TypeScript",
      "Next.js",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Supabase",
      "Markdown",
      "APIs",
    ],
    visual: "documentation",
    featured: true,
  },
  {
    id: "micromouse",
    index: "02",
    title: "Micromouse — navegação e controle",
    category: "Sistemas embarcados",
    categoryKey: "embedded",
    description:
      "Software que conecta uma interface web ao robô para configurar labirintos e apoiar sua navegação.",
    details:
      "O projeto explora comunicação com o dispositivo, definição das dimensões e passagens do labirinto e algoritmos como Flood Fill, integrando interface, lógica e hardware.",
    status: "Em desenvolvimento",
    technologies: [
      "React",
      "TypeScript",
      "ESP",
      "Flood Fill",
      "Web",
      "Dispositivos",
    ],
    visual: "micromouse",
  },
  {
    id: "classificacao-aves",
    index: "03",
    title: "Classificação de aves com Deep Learning",
    category: "Inteligência artificial",
    categoryKey: "ai",
    description:
      "Experimento de visão computacional para classificar múltiplas classes de aves e estudar decisões de modelagem.",
    details:
      "Inclui experimentação com CNNs e arquiteturas do tipo ResNet, aumento de dados, regularização, normalização e avaliação de desempenho.",
    status: "Estudo experimental",
    technologies: [
      "Python",
      "TensorFlow",
      "Keras",
      "PyTorch",
      "ResNet",
      "Computer Vision",
    ],
    visual: "birds",
  },
  {
    id: "telemetria-micromouse",
    index: "04",
    title: "Telemetria para Micromouse",
    category: "Dados & Sistemas",
    categoryKey: "data",
    description:
      "Uma interface para aproximar controle, monitoramento de dados e sistemas embarcados.",
    details:
      "O espaço está preparado para apresentar visualização de dados, comunicação entre sistemas e uma interface de controle em tempo real ou próximo disso.",
    status: "Conceito",
    technologies: [
      "Visualização de dados",
      "Web",
      "Telemetria",
      "Sistemas embarcados",
    ],
    visual: "telemetry",
  },
];

export const projectFilters = [
  { key: "all", label: "Todos" },
  { key: "software", label: "Software" },
  { key: "embedded", label: "Embarcados" },
  { key: "ai", label: "IA" },
  { key: "data", label: "Dados" },
] as const;

export const futureProjects = [
  {
    index: "05",
    title: "Próximo experimento",
    status: "Em exploração",
    description:
      "Uma ideia reservada para ser investigada, testada e documentada.",
  },
  {
    index: "06",
    title: "Projeto em construção",
    status: "Em desenvolvimento",
    description:
      "Novos aprendizados e decisões aparecerão aqui quando estiverem prontos para ser compartilhados.",
  },
  {
    index: "07",
    title: "Pesquisa aplicada",
    status: "Planejado",
    description:
      "Um futuro estudo na interseção entre software, dados e inteligência artificial.",
  },
  {
    index: "08",
    title: "Novo projeto em breve",
    status: "Em breve",
    description: "O portfólio continua crescendo junto com a minha jornada.",
  },
] as const;
