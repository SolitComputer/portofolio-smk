import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { projects, projectsSection } from "@/data/portfolio";

export function Proyek() {
  return (
    <section id="proyek" className="border-y border-edge/60 bg-section py-12 lg:py-3">
      <div className="reveal wrap grid gap-8 lg:grid-cols-[15.1rem_1fr] lg:gap-4">
        <div className="lg:pt-3.5">
          <SectionIntro section={projectsSection} />
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </ul>
      </div>
    </section>
  );
}
