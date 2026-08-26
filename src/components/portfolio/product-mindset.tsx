import { ArrowDownRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

export function ProductMindset() {
  return (
    <section className="product-section" aria-labelledby="product-title">
      <div className="page-shell">
        <Reveal className="product-panel">
          <div className="product-panel__topline">
            <span>04 / ENGENHARIA COM VISÃO DE PRODUTO</span>
            <span>PROBLEMA → DECISÃO → ENTREGA</span>
          </div>
          <div className="product-panel__content">
            <h2 id="product-title">
              Engenharia ganha impacto quando começa no <em>problema certo.</em>
            </h2>
            <div>
              <ArrowDownRight aria-hidden="true" />
              <p>
                Produtos me interessam porque exigem conectar necessidades de pessoas,
                objetivos de negócio e decisões técnicas. Quero crescer em times que testam
                hipóteses, compartilham feedback e entregam soluções confiáveis, simples de
                evoluir e preparadas para ganhar escala.
              </p>
            </div>
          </div>
          <div className="product-panel__route" aria-hidden="true">
            <i /><i /><i /><i /><i />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
