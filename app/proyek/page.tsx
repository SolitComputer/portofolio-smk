import type { Metadata } from "next";
import Image from "next/image";
import { SubPage } from "@/components/ui/SubPage";
import { projects, projectsSection } from "@/data/portfolio";

export const metadata: Metadata = { title: "Proyek", description: projectsSection.description };

export default function ProyekPage() {
  return (
    <SubPage section={projectsSection}>
      <div className="grid gap-6">
        {projects.map((project, index) => (
          <article
            key={project.slug}
            id={project.slug}
            className="grid overflow-hidden rounded-3xl border border-edge bg-white shadow-soft md:grid-cols-2"
          >
            <Image
              src={project.image}
              loading={index === 0 ? "eager" : "lazy"}
              alt={project.imageAlt}
              width={1400}
              height={840}
              sizes="(min-width: 1200px) 560px, (min-width: 768px) 50vw, 100vw"
              className="h-full w-full object-cover"
            />
            <div className="self-center p-6 md:p-8">
              <h2 className="text-xl font-bold tracking-tight md:text-2xl">{project.title}</h2>
              <p className="mt-2">{project.description}</p>
            </div>
          </article>
        ))}
      </div>
    </SubPage>
  );
}
