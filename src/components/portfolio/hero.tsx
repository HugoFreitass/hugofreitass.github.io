"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { portfolioConfig } from "@/config/portfolio.config";

function RouteVisual() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="route-visual"
      aria-hidden="true"
      initial={reduceMotion ? false : { scale: 0.96, rotate: 1 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <div className="route-visual__chrome">
        <span>ROUTE_ENGINE</span>
        <span className="route-visual__status">
          <i /> ONLINE
        </span>
      </div>
      <div className="route-visual__canvas">
        <Image
          className="route-visual__avatar"
          src="/images/hugo-avatar.png"
          alt=""
          width={1199}
          height={1285}
          preload
          sizes="(max-width: 58rem) 90vw, 34rem"
        />
        <svg viewBox="0 0 520 500" fill="none" focusable="false">
          <g className="maze-grid">
            <path d="M28 28H492V472H28V28Z" />
            <path d="M85 28V142H143V84H202V199H260V84H319V142H377V28" />
            <path d="M28 199H85V257H202V315H85V472" />
            <path d="M143 142V199H202" />
            <path d="M260 199H377V84H435V199H492" />
            <path d="M319 199V257H260V373H202V472" />
            <path d="M377 257H492" />
            <path d="M319 315H435V373H377V472" />
            <path d="M28 373H143V431H260" />
            <path d="M435 373V431H492" />
          </g>
          <motion.path
            className="maze-route-glow"
            d="M56 55H114V171H231V228H290V171H406V228H464V286H406V344H348V402H290V447H348"
            pathLength={1}
            initial={reduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, delay: 0.55, ease: "easeInOut" }}
          />
          <motion.path
            className="maze-route"
            d="M56 55H114V171H231V228H290V171H406V228H464V286H406V344H348V402H290V447H348"
            pathLength={1}
            initial={reduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, delay: 0.55, ease: "easeInOut" }}
          />
          <circle className="maze-node maze-node--start" cx="56" cy="55" r="8" />
          <motion.circle
            className="maze-node maze-node--end"
            cx="348"
            cy="447"
            r="9"
            initial={reduceMotion ? false : { opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.8, type: "spring", stiffness: 220 }}
          />
        </svg>
        <span className="coordinate coordinate--top">A:01</span>
        <span className="coordinate coordinate--bottom">G:07</span>
        <div className="route-tag route-tag--logic">
          <span>ALGORITMO</span>
          <strong>Flood Fill</strong>
        </div>
        <div className="route-tag route-tag--signal">
          <span>SINAL</span>
          <strong>Software → mundo</strong>
        </div>
      </div>
      <div className="route-visual__footer">
        <span>INPUT / CURIOSIDADE</span>
        <span>OUTPUT / PRODUTO</span>
      </div>
    </motion.div>
  );
}

export function Hero() {
  const reduceMotion = useReducedMotion();
  const reveal = (delay: number) => ({
    initial: reduceMotion ? false : { y: 18 },
    animate: { y: 0 },
    transition: { duration: 0.55, delay, ease: [0.2, 0.8, 0.2, 1] as const },
  });

  return (
    <section id="inicio" className="hero" data-section aria-labelledby="hero-title">
      <div className="hero__background" aria-hidden="true" />
      <div className="page-shell hero__grid">
        <div className="hero__content">
          <motion.div className="hero__kicker" {...reveal(0.05)}>
            <span className="hero__kicker-mark">HFS</span>
            <span>Engenharia de Software</span>
            <span className="hero__kicker-divider" />
            <span>UnB</span>
          </motion.div>

          <motion.h1 id="hero-title" className="hero__title" {...reveal(0.12)}>
            Transformo problemas em <span>software útil.</span>
            <br />
            Aprendo rápido para entregar <em>melhor.</em>
          </motion.h1>

          <motion.p className="hero__description" {...reveal(0.2)}>
            Sou Hugo Freitas Silva, estudante de Engenharia de Software na UnB.
            Construo aplicações full-stack e exploro inteligência artificial,
            conectando requisitos, código e experiência do usuário para resolver
            problemas reais em equipe.
          </motion.p>

          <motion.div className="hero__availability" {...reveal(0.27)}>
            <span className="status-pulse" />
            {portfolioConfig.availability}
          </motion.div>

          <motion.div className="hero__actions" {...reveal(0.34)}>
            <a className="button button--primary" href="#projetos">
              Ver projetos
              <ArrowDown aria-hidden="true" />
            </a>
            <a className="button button--secondary" href="#contato">
              Entrar em contato
              <ArrowRight aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div className="hero__social" {...reveal(0.4)}>
            <span>ENCONTRE-ME</span>
            <a
              href={portfolioConfig.links.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub de Hugo Freitas Silva — abre em nova aba"
            >
              <GitHubIcon />
              GitHub
              <ArrowUpRight aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        <div className="hero__visual">
          <RouteVisual />
        </div>
      </div>

      <a className="hero__scroll" href="#projetos">
        <span>Conheça meu trabalho</span>
        <ArrowDown aria-hidden="true" />
      </a>
    </section>
  );
}
