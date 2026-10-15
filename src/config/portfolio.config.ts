export const portfolioConfig = {
  name: "Hugo Freitas Silva",
  shortName: "HFS",
  role: "Estudante de Engenharia de Software",
  university: "Universidade de Brasília",
  universityShort: "UnB",
  availability: "Disponível para estágio em Engenharia de Software",
  description:
    "Estudante de Engenharia de Software na UnB com experiência prática em desenvolvimento full-stack, requisitos e inteligência artificial, transformando problemas reais em produtos confiáveis e fáceis de evoluir.",
  siteUrl: "https://hugofreitass.github.io/portfolio-2026",
  links: {
    github: "https://github.com/HugoFreitass",
    linkedin: "https://www.linkedin.com/in/hugo-freitas-silva-7b9874240",
    email: "hugofreitass084@gmail.com",
    resume: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/curriculo-hugo-freitas.pdf`,
  },
} as const;

export const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Conquistas", href: "#conquistas" },
  { label: "Projetos", href: "#projetos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Contato", href: "#contato" },
] as const;

export type NavigationItem = (typeof navigation)[number];
