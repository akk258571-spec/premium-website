import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Проекты",
  description: "Проекты и концепты ILYA WORK. Концептуальные работы помечены отдельно.",
};

export default function ProjectsPage() {
  return (
    <>
      <SectionHeading
        eyebrow="SELECTED WORK"
        title={<>Ideas in<br /><span>progress.</span></>}
        description="Небольшая витрина собственных разработок и демонстрационных концептов."
      />
      <section className="section">
        <div className="shell">
          <div className="project-grid">
            {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
          </div>
          <p className="projects-note">
            Прозрачность важна: концепты и демо-проекты отмечены явно. Здесь нет
            выдуманных клиентских кейсов, отзывов или показателей.
          </p>
        </div>
      </section>
    </>
  );
}
