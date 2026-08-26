import { ArrowDownRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

export function ProductMindset() {
  return (
    <section className="product-section" aria-labelledby="product-title">
      <div className="page-shell">
        <Reveal className="product-panel">
          <div className="product-panel__topline">
            <span>06 / POR QUE CONSTRUIR PRODUTOS?</span>
            <span>ENGENHARIA → PESSOAS</span>
          </div>
          <div className="product-panel__content">
            <h2 id="product-title">
              Tecnologia fica mais interessante quando encontra o <em>mundo real.</em>
            </h2>
            <div>
              <ArrowDownRight aria-hidden="true" />
              <p>
                Produtos me interessam porque aproximam engenharia de situações reais:
                decisões precisam considerar escala, contexto, experiência e evolução contínua.
                Quero aprender com pessoas experientes, colaborar em problemas difíceis e
                transformar experimentos em soluções úteis para muita gente.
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
