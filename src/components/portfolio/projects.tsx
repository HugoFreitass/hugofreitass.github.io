"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { projectFilters, projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "./project-card";
import { Technologies } from "./technologies";

type FilterKey = (typeof projectFilters)[number]["key"];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const reduceMotion = useReducedMotion();
  const filteredProjects = projects
    .filter((project) => activeFilter === "all" || project.categoryKey === activeFilter)
    .sort((first, second) => Number(Boolean(second.featured)) - Number(Boolean(first.featured)));

  return (
    <section id="projetos" className="section projects-section" data-section aria-labelledby="projects-title">
      <div className="page-shell">
        <SectionHeading
          index="01"
          eyebrow="Projetos selecionados"
          title="Do problema à solução em funcionamento."
          description="Projetos em equipe e estudos práticos em que conecto requisitos, decisões técnicas e aprendizado contínuo para transformar ideias em entregas concretas."
        />

        <Technologies />

        <div className="project-filters" role="group" aria-label="Filtrar projetos por categoria">
          {projectFilters.map((filter) => (
            <button
              key={filter.key}
              className={activeFilter === filter.key ? "is-active" : ""}
              type="button"
              aria-pressed={activeFilter === filter.key}
              onClick={() => setActiveFilter(filter.key)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <motion.div className="projects-grid" layout={!reduceMotion}>
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredProjects.map((project) => (
              <motion.div
                className={project.featured ? "project-grid-item project-grid-item--featured" : "project-grid-item"}
                key={project.id}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { y: 12 }}
                animate={{ y: 0 }}
                exit={reduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.25 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
