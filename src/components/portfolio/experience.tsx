import { ArrowDownRight, Blocks, MessagesSquare, Puzzle, UsersRound, Workflow } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const skills = [
  { icon: Workflow, label: "Operações & processos" },
  { icon: UsersRound, label: "Colaboração em equipe" },
  { icon: MessagesSquare, label: "Comunicação clara" },
  { icon: Blocks, label: "Execução & melhoria" },
  { icon: Puzzle, label: "Resolução de problemas" },
];

export function Experience() {
  return (
    <section id="experiencia" className="section experience-section" data-section aria-labelledby="experience-title">
      <div className="page-shell">
        <SectionHeading
          index="03"
          eyebrow="Experiência"
          title="Colaboração também é engenharia."
          description="Processos claros, comunicação e responsabilidade compartilhada tornam boas ideias executáveis."
        />

        <Reveal className="experience-card">
          <div className="experience-card__identity">
            <div className="experience-card__monogram" aria-hidden="true">
              <Image
                src="/images/orcestra-symbol.png"
                alt=""
                width={448}
                height={448}
                sizes="4.2rem"
              />
            </div>
            <div>
              <p>EMPRESA JÚNIOR / GAMIFICAÇÃO</p>
              <h3>Orc&apos;estra Gamificação</h3>
              <span>Assessor de Operações</span>
            </div>
          </div>

          <div className="experience-card__body">
            <ArrowDownRight className="experience-card__arrow" aria-hidden="true" />
            <figure className="experience-card__media">
              <Image
                src="/images/orcestra-desafio.png"
                alt="Equipe da Orc'estra Gamificação reunida no evento O Desafio"
                width={2048}
                height={1152}
                sizes="(max-width: 64rem) 100vw, 58vw"
              />
            </figure>
            <p>
              Como Assessor de Operações, apoio a organização de processos internos e
              a comunicação entre diferentes frentes da empresa júnior. A experiência
              me ensina a assumir responsabilidade, alinhar expectativas e transformar
              decisões coletivas em execução — habilidades que aplico também nos
              projetos de software.
            </p>
            <div className="experience-skills">
              {skills.map(({ icon: Icon, label }) => (
                <span key={label}>
                  <Icon aria-hidden="true" />
                  {label}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
