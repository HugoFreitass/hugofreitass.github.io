import { ScanSearch } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { explorationTopics } from "@/data/portfolio";

export function Exploring() {
  return (
    <section className="section exploring-section" aria-labelledby="exploring-title">
      <div className="page-shell">
        <Reveal className="exploring-intro">
          <div className="exploring-intro__eyebrow">
            <ScanSearch aria-hidden="true" />
            <span>EM ESTUDO / AGORA</span>
          </div>
          <h2 id="exploring-title">O que estou explorando.</h2>
          <p>
            Minha curiosidade atual está voltada a como modelos percebem dados,
            como sistemas evoluem e como software conversa com infraestrutura e hardware.
          </p>
        </Reveal>

        <div className="exploration-grid">
          <span className="exploration-grid__route" aria-hidden="true" />
          {explorationTopics.map((topic, index) => (
            <Reveal className="exploration-card" delay={index * 0.045} key={topic.title}>
              <div className="exploration-card__top">
                <span>{topic.index}</span>
                <i />
                <span>EM ESTUDO</span>
              </div>
              <p>{topic.accent}</p>
              <h3>{topic.title}</h3>
              <span>{topic.description}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
