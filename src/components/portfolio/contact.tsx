import { ArrowUpRight, Download, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { Reveal } from "@/components/ui/reveal";
import { portfolioConfig } from "@/config/portfolio.config";

export function Contact() {
  const { links } = portfolioConfig;

  return (
    <section id="contato" className="section contact-section" data-section aria-labelledby="contact-title">
      <div className="page-shell">
        <Reveal className="contact-heading">
          <div className="section-signature" aria-hidden="true">
            <span>07</span>
            <span>Contato</span>
            <span className="section-signature__line" />
          </div>
          <p>UMA CONVERSA PODE SER O PRIMEIRO PASSO</p>
          <h2 id="contact-title">Vamos construir algo interessante?</h2>
          <span>
            Estou buscando uma oportunidade de estágio em que possa aprender rápido,
            colaborar de verdade e contribuir com software que tenha impacto real.
          </span>
        </Reveal>

        <Reveal className="contact-actions" delay={0.08}>
          {links.email ? (
            <a className="contact-link contact-link--primary" href={`mailto:${links.email}`}>
              <span><Mail aria-hidden="true" /> Enviar e-mail</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          ) : (
            <span className="contact-link contact-link--disabled" aria-disabled="true">
              <span><Mail aria-hidden="true" /> E-mail</span>
              <small>Contato em breve</small>
            </span>
          )}

          <a className="contact-link" href={links.github} target="_blank" rel="noreferrer">
            <span><GitHubIcon /> GitHub</span>
            <ArrowUpRight aria-hidden="true" />
          </a>

          {links.linkedin ? (
            <a className="contact-link" href={links.linkedin} target="_blank" rel="noreferrer">
              <span><LinkedInIcon /> LinkedIn</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          ) : (
            <span className="contact-link contact-link--disabled" aria-disabled="true">
              <span><LinkedInIcon /> LinkedIn</span>
              <small>Link ainda não configurado</small>
            </span>
          )}

          {links.resume ? (
            <a className="contact-link" href={links.resume} download>
              <span><Download aria-hidden="true" /> Baixar currículo</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          ) : (
            <span className="contact-link contact-link--disabled" aria-disabled="true">
              <span><Download aria-hidden="true" /> Baixar currículo</span>
              <small>Currículo em breve</small>
            </span>
          )}
        </Reveal>
      </div>
    </section>
  );
}
