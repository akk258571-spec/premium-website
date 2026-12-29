import type { ProjectConcept } from "@/content/projects";

const visualLabel: Record<ProjectConcept["visual"], string> = {
  studio: "IW.",
  bot: "TG",
  python: "PY",
};

export function ProjectCard({ project }: { project: ProjectConcept }) {
  return (
    <article className="project-card" data-reveal>
      <div className={`project-art project-art-${project.visual}`} aria-hidden="true">
        <span className="project-art-mark">{visualLabel[project.visual]}</span>
      </div>
      <div className="project-card-content">
        <div className="project-topline">
          <span>{project.category}</span>
          <span className="project-label">{project.label}</span>
        </div>
        <h2>{project.title}</h2>
        <p>{project.description}</p>
        <div className="project-tags">
          {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
      </div>
    </article>
  );
}
