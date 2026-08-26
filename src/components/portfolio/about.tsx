import { Braces, FlaskConical, Network } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const interests = [
  "Desenvolvimento Web",
  "Engenharia de Software",
  "Inteligência Artificial",
  "Machine Learning",
  "Deep Learning",
  "Processamento de Imagens",
  "Sistemas & Algoritmos",
  "Gamificação & Inovação",
];

const principles = [
  {
    icon: Network,
    verb: "Entender",
    text: "como as partes se conectam e quais decisões sustentam o sistema.",
  },
  {
    icon: FlaskConical,
    verb: "Experimentar",
    text: "ideias na prática, observar resultados e ajustar o caminho.",
  },
  {
    icon: Braces,
    verb: "Construir",
    text: "soluções organizadas, documentadas e prontas para evoluir.",
  },
];

export function About() {
  return (
    <section id="sobre" className="section about-section" data-section aria-labelledby="about-title">
      <div className="page-shell">
        <SectionHeading
          index="02"
          eyebrow="Sobre mim"
          title="Curiosidade técnica com os pés na prática."
        />

        <div className="about-layout">
          <Reveal className="about-statement">
            <p>
              Gosto de ir além do <span>“funciona”</span>: quero entender o porquê,
              as escolhas e o que pode ser melhorado.
            </p>
            <div className="about-statement__marker" aria-hidden="true">
              <span>TEORIA</span>
              <i />
              <span>PRÁTICA</span>
            </div>
          </Reveal>

          <Reveal className="about-copy" delay={0.08}>
            <p>
              É assim que estudo, experimento e construo — aproximando teoria,
              código e problemas reais. Tenho interesse em entender como uma ideia
              se torna um produto confiável e como diferentes partes de um sistema
              evoluem juntas.
            </p>
            <p>
              Minha formação passa por desenvolvimento web, engenharia de software,
              sistemas e algoritmos, e se expande para machine learning, deep learning,
              processamento de imagens e sistemas embarcados. Gamificação e inovação
              também fazem parte desse repertório.
            </p>
          </Reveal>
        </div>

        <div className="principles-grid">
          {principles.map((principle, index) => {
            const Icon = principle.icon;
            return (
              <Reveal className="principle-card" delay={index * 0.06} key={principle.verb}>
                <div className="principle-card__icon"><Icon aria-hidden="true" /></div>
                <span>0{index + 1}</span>
                <h3>{principle.verb}</h3>
                <p>{principle.text}</p>
              </Reveal>
            );
          })}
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
