export const portfolioConfig = {
  name: "Hugo Freitas Silva",
  shortName: "HFS",
  role: "Estudante de Engenharia de Software",
  university: "Universidade de Brasília",
  universityShort: "UnB",
  availability: "Em busca de uma oportunidade de estágio",
  description:
    "Estudante de Engenharia de Software na UnB, explorando desenvolvimento web, sistemas e inteligência artificial para transformar problemas complexos em soluções claras, úteis e bem construídas.",
  siteUrl: "https://hugofreitass.github.io/portfolio-2026",
  links: {
    github: "https://github.com/HugoFreitass",
    // Preencha somente com informações confirmadas antes da publicação.
    linkedin: "",
    email: "",
    // Exemplo para um PDF em public/: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/curriculo.pdf`
    resume: "",
  },
} as const;

export const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Projetos", href: "#projetos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Tecnologias", href: "#tecnologias" },
  { label: "Jornada", href: "#jornada" },
  { label: "Contato", href: "#contato" },
] as const;

export type NavigationItem = (typeof navigation)[number];
