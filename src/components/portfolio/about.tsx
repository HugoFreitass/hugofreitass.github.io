import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const interests = [
  "Desenvolvimento Full-stack",
  "Engenharia de Software",
  "Arquitetura de Software",
  "Produto & Experiência",
  "Inteligência Artificial",
  "Machine Learning",
  "Sistemas & Algoritmos",
  "Sistemas Embarcados",
];

export function About() {
  return (
    <section id="sobre" className="section about-section" data-section aria-labelledby="about-title">
      <div className="page-shell">
        <SectionHeading
          index="02"
          eyebrow="Sobre mim"
          title="Curiosidade para aprender. Critério para construir."
        />

        <div className="about-layout">
          <Reveal className="about-statement">
            <p>
              Não quero apenas fazer <span>funcionar</span>: quero entender o problema,
              os trade-offs e como a solução pode evoluir.
            </p>
            <div className="about-statement__marker" aria-hidden="true">
              <span>PROBLEMA</span>
              <i />
              <span>SOLUÇÃO</span>
            </div>
          </Reveal>

          <Reveal className="about-copy" delay={0.08}>
            <p>
              Aprendo colocando ideias em prática: investigo o contexto, divido
              problemas em partes menores, valido decisões e ajusto o caminho a partir
              de feedback. Nos projetos acadêmicos, combino autonomia para avançar com
              abertura para construir em equipe.
            </p>
            <p>
              Minha formação combina desenvolvimento full-stack, requisitos, sistemas
              e algoritmos com estudos em machine learning, visão computacional e
              sistemas embarcados. Essa amplitude me ajuda a conectar experiência do
              usuário, regras de negócio, dados e operação sem perder o foco no problema.
            </p>
          </Reveal>
        </div>

        <Reveal className="interests-row">
          <span className="interests-row__label">INTERESSES /</span>
          <ul>
            {interests.map((interest) => <li key={interest}>{interest}</li>)}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
