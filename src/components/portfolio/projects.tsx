"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { futureProjects, projectFilters, projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "./project-card";

type FilterKey = (typeof projectFilters)[number]["key"];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const reduceMotion = useReducedMotion();
  const filteredProjects = projects.filter(
    (project) => activeFilter === "all" || project.categoryKey === activeFilter,
  );

  return (
    <section id="projetos" className="section projects-section" data-section aria-labelledby="projects-title">
      <div className="page-shell">
        <SectionHeading
          index="01"
          eyebrow="Projetos selecionados"
          title="Curiosidade transformada em prática."
          description="Cada projeto é uma oportunidade de investigar um problema, tomar decisões técnicas e registrar o que aprendi no caminho."
        />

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

        {activeFilter === "all" ? (
          <div className="future-projects">
            <div className="future-projects__heading">
              <span>LAB / PRÓXIMOS CAPÍTULOS</span>
              <span>O portfólio foi preparado para continuar crescendo.</span>
            </div>
            <div className="future-projects__grid">
              {futureProjects.map((project) => (
                <article className="future-card" key={project.index}>
                  <div>
                    <span>{project.index}</span>
                    <Plus aria-hidden="true" />
                  </div>
                  <p>{project.status}</p>
                  <h3>{project.title}</h3>
                  <span>{project.description}</span>
                </article>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
