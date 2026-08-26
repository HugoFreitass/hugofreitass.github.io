import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { journey } from "@/data/portfolio";

export function Journey() {
  return (
    <section id="jornada" className="section journey-section" data-section aria-labelledby="journey-title">
      <div className="page-shell">
        <SectionHeading
          index="05"
          eyebrow="Jornada"
          title="Uma trajetória construída por camadas."
          description="Sem atalhos artificiais: cada etapa amplia meu repertório e muda a forma como enxergo o próximo problema."
        />

        <ol className="journey-list">
          {journey.map((item, index) => (
            <li key={item.index}>
              <Reveal className="journey-item" delay={index * 0.04}>
                <div className="journey-item__index">
                  <span>{item.index}</span>
                  <i aria-hidden="true" />
                </div>
                <div className="journey-item__content">
                  <p>{item.eyebrow}</p>
                  <h3>{item.title}</h3>
                  <span>{item.description}</span>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
