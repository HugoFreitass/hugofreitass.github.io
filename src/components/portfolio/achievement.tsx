import { ArrowUpRight, Trophy } from "lucide-react";
import Image from "next/image";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { Reveal } from "@/components/ui/reveal";

const facts = [
  { label: "Projeto", value: "Hindsight" },
  { label: "Hackathon", value: "28–30 ago 2026 · online" },
  { label: "Contexto fixo", value: "−25,9% no teste A/B" },
  { label: "Custo de API", value: "−19,7% na mesma tarefa" },
];

export function Achievement() {
  return (
    <section id="conquistas" className="section achievement-section" data-section aria-labelledby="achievement-title">
      <div className="page-shell">
        <Reveal className="achievement-card">
          <div className="achievement-card__topline">
            <span className="achievement-card__badge">
              <Trophy aria-hidden="true" />
              Destaque / Conquista
            </span>
            <span>IBM TECHXCHANGE 2026</span>
          </div>

          <div className="achievement-card__grid">
            <figure className="achievement-card__media">
              <Image
                src="/images/ibm-hackathon-osbirubob.jpg"
                alt="Hugo e os colegas do time OsBiruBob segurando o banner do IBM TechXchange 2026 Pre-conference Dev Day Hackathon em frente à Unidade Acadêmica da UnB"
                width={960}
                height={1280}
                sizes="(max-width: 58rem) 100vw, 34rem"
              />
              <figcaption>
                <span>TIME OSBIRUBOB</span>
                <span>UnB · 2026</span>
              </figcaption>
            </figure>

            <div className="achievement-card__content">
              <p className="achievement-card__eyebrow">Pre-conference Dev Day Hackathon</p>
              <h2 id="achievement-title">
                Vencemos o hackathon da <em>IBM TechXchange.</em>
              </h2>
              <p>
                Com o time OsBiruBob, venci o IBM TechXchange 2026 Pre-conference Dev Day
                Hackathon, competição online da IBM aberta a desenvolvedores de todo o mundo
                e realizada como prévia da TechXchange 2026, sua principal conferência
                técnica, em Atlanta. Depois do IBM Dev Day: Bob in Action, tivemos três dias
                para construir, com o IBM Bob — assistente de desenvolvimento com IA
                agêntica —, uma solução que melhorasse um fluxo real de trabalho de
                desenvolvedores.
              </p>
              <p>
                Nosso projeto foi o Hindsight: uma aplicação web que lê os logs de sessão do
                IBM Bob, mostra onde a configuração do agente desperdiça contexto e tokens e
                gera uma configuração corrigida, como um AGENTS.md com as regras do
                repositório. Em um teste A/B com a mesma tarefa, a nova configuração reduziu
                o contexto fixo em 25,9% e o custo de API em 19,7%, com todo o processamento
                local, direto no navegador.
              </p>

              <dl className="achievement-facts">
                {facts.map(({ label, value }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="achievement-card__links">
                <a href="https://heitorm50.github.io/OsBiruBob/" target="_blank" rel="noreferrer">
                  Ver demo do Hindsight
                  <ArrowUpRight aria-hidden="true" />
                </a>
                <a href="https://github.com/HeitorM50/OsBiruBob" target="_blank" rel="noreferrer">
                  <GitHubIcon />
                  Repositório
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
