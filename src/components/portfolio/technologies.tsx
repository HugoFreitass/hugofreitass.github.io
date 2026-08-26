import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { technologyGroups } from "@/data/portfolio";

export function Technologies() {
  return (
    <section id="tecnologias" className="section technologies-section" data-section aria-labelledby="technologies-title">
      <div className="page-shell">
        <SectionHeading
          index="04"
          eyebrow="Tecnologias & fundamentos"
          title="Ferramentas mudam. A base permanece."
          description="Um repertório em construção, organizado pelas áreas que estudo e aplico em projetos."
        />

        <div className="technology-list">
          {technologyGroups.map((group, groupIndex) => (
            <Reveal className="technology-row" delay={groupIndex * 0.035} key={group.label}>
              <div className="technology-row__index">{group.index}</div>
              <div className="technology-row__heading">
                <h3>{group.label}</h3>
                <p>{group.description}</p>
              </div>
              <ul aria-label={`Tecnologias de ${group.label}`}>
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <ArrowUpRight className="technology-row__arrow" aria-hidden="true" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
