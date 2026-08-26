import { ArrowDownRight, Blocks, MessagesSquare, Puzzle, UsersRound, Workflow } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const skills = [
  { icon: Workflow, label: "Operações & processos" },
  { icon: UsersRound, label: "Colaboração em equipe" },
  { icon: MessagesSquare, label: "Comunicação" },
  { icon: Blocks, label: "Gamificação & inovação" },
  { icon: Puzzle, label: "Resolução de problemas" },
];

export function Experience() {
  return (
    <section id="experiencia" className="section experience-section" data-section aria-labelledby="experience-title">
      <div className="page-shell">
        <SectionHeading
          index="03"
          eyebrow="Experiência"
          title="Experiência além do código."
          description="Software também é feito de pessoas, processos e decisões bem comunicadas."
        />

        <Reveal className="experience-card">
          <div className="experience-card__identity">
            <div className="experience-card__monogram" aria-hidden="true">O&apos;</div>
            <div>
              <p>EMPRESA JÚNIOR / GAMIFICAÇÃO</p>
              <h3>Orc&apos;estra Gamificação</h3>
              <span>Assessor de Operações</span>
            </div>
          </div>

          <div className="experience-card__body">
            <ArrowDownRight className="experience-card__arrow" aria-hidden="true" />
            <p>
              A atuação em Operações aproxima organização, processos internos,
              comunicação e trabalho em equipe. É uma experiência que amplia meu
              olhar sobre como pessoas, decisões e execução se conectam — repertório
              que levo também para a construção de software.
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
