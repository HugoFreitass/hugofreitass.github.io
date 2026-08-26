export type ProjectVisual =
  | "documentation"
  | "micromouse"
  | "birds"
  | "telemetry"
  | "crianex";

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
    id: "micromouse",
    index: "02",
    title: "Micromouse — navegação e controle",
    category: "Sistemas embarcados",
    categoryKey: "embedded",
    description:
      "Interface web para configurar labirintos e apoiar a navegação de um robô autônomo.",
    details:
      "Em equipe, trabalho na integração entre interface, lógica de navegação e hardware. O projeto modela dimensões e passagens do labirinto, comunicação com o dispositivo e o algoritmo Flood Fill, exigindo testes e ajustes a partir do comportamento do robô.",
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
    demo: "https://fcte-pi1.github.io/2026_1_PI1_Grupo01_Hilmer/",
  },
  {
    id: "classificacao-aves",
    index: "03",
    title: "Classificação de aves com Deep Learning",
    category: "Inteligência artificial",
    categoryKey: "ai",
    description:
      "Estudo de visão computacional para classificar espécies de aves e comparar estratégias de modelagem.",
    details:
      "Treinei e avaliei CNNs e arquiteturas ResNet, experimentando aumento de dados, regularização e normalização para entender seus efeitos sobre desempenho e generalização.",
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
    github: "https://github.com/HugoFreitass/Classificador-de-especies-de-passaros",
  },
  {
    id: "crianex",
    index: "01",
    title: "Crianex",
    category: "Engenharia de Software",
    categoryKey: "software",
    description:
      "Plataforma bilíngue que reúne vitrine pública e operação interna, conectando SSR e SEO a CRM, tickets, métricas e faturamento.",
    details:
      "Como Chief Programmer, com atuação em liderança técnica e backend, contribuo em equipe no levantamento de requisitos, casos de uso e rastreabilidade, além da implementação full-stack. O projeto conecta necessidades reais do cliente a decisões de segurança, LGPD, testes e evolução da arquitetura.",
    status: "Em desenvolvimento",
    technologies: [
      "SvelteKit",
      "TypeScript",
      "Express.js",
      "PostgreSQL",
      "Supabase",
      "SSR",
      "RLS",
      "OWASP Top 10",
      "LGPD",
    ],
    visual: "crianex",
    featured: true,
    github: "https://github.com/mdsreq-fga-unb/REQ-2026.1-T02-Crianex-",
    demo: "https://crianex.onrender.com/",
  },
];

export const projectFilters = [
  { key: "all", label: "Todos" },
  { key: "software", label: "Software" },
  { key: "embedded", label: "Embarcados" },
  { key: "ai", label: "IA" },
  { key: "data", label: "Dados" },
] as const;
