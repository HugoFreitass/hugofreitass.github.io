import { ArrowUpRight, Code2, LockKeyhole } from "lucide-react";
import type { Project } from "@/data/projects";
import { ProjectVisual } from "./project-visual";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const hasLinks = Boolean(project.github || project.demo);

  return (
    <article
      className={`project-card ${project.featured ? "project-card--featured" : ""}`}
      aria-labelledby={`project-${project.id}`}
    >
      <div className="project-card__topline">
        <span>{project.index} / {project.category}</span>
        <span className="project-status"><i /> {project.status}</span>
      </div>

      <ProjectVisual type={project.visual} title={project.title} />

      <div className="project-card__content">
        <h3 id={`project-${project.id}`}>{project.title}</h3>
        <p className="project-card__description">{project.description}</p>
        <p className="project-card__details">{project.details}</p>

        <ul className="tag-list" aria-label="Tecnologias utilizadas">
          {project.technologies.slice(0, project.featured ? 7 : 5).map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
          {project.technologies.length > (project.featured ? 7 : 5) ? (
            <li>+{project.technologies.length - (project.featured ? 7 : 5)}</li>
          ) : null}
        </ul>

        <div className="project-card__links">
          {project.github ? (
            <a href={project.github} target="_blank" rel="noreferrer">
              <Code2 aria-hidden="true" /> Ver código <ArrowUpRight aria-hidden="true" />
            </a>
          ) : null}
          {project.demo ? (
            <a href={project.demo} target="_blank" rel="noreferrer">
              Abrir projeto <ArrowUpRight aria-hidden="true" />
            </a>
          ) : null}
          {!hasLinks ? (
            <span className="project-card__unpublished">
              <LockKeyhole aria-hidden="true" /> Links ainda não publicados
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
