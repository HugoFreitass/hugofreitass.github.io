import { ArrowUp } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio.config";

export function Footer() {
  return (
    <footer className="footer">
      <div className="page-shell footer__inner">
        <div className="footer__brand">
          <span>{portfolioConfig.shortName}</span>
          <p>
            Projetado e desenvolvido por {portfolioConfig.name}.
            <br />
            <small>Construído para apresentar decisões, aprendizados e entregas reais.</small>
          </p>
        </div>
        <div className="footer__meta">
          <span>WEB / SOFTWARE / IA</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
        <a className="footer__top icon-button" href="#inicio" aria-label="Voltar ao início">
          <ArrowUp aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
