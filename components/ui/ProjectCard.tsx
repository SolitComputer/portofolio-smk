import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/portfolio";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <li className="group relative flex flex-col overflow-hidden rounded-[1.1rem] border border-edge bg-white shadow-soft transition duration-200 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[5/3] overflow-hidden lg:aspect-auto lg:h-[6.25rem]">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-4 lg:px-3 lg:pt-3 lg:pb-2.5">
        <h3 className="text-base font-bold tracking-tight lg:text-[0.78rem]">{project.title}</h3>
        <div className="mt-1.5 flex flex-1 items-end justify-between gap-3">
          <p className="self-start text-sm leading-snug lg:text-[0.74rem] lg:leading-[1.4]">
            {project.description}
          </p>
          {/* after:inset-0 membuat seluruh card bisa diklik */}
          <Link
            href={`/proyek#${project.slug}`}
            aria-label={`Lihat proyek ${project.title}`}
            className="grid size-11 shrink-0 place-items-center rounded-full bg-arrow text-primary transition duration-200 group-hover:bg-primary group-hover:text-white after:absolute after:inset-0 lg:size-7"
          >
            <ArrowRight aria-hidden="true" className="size-4 lg:size-3.5" />
          </Link>
        </div>
      </div>
    </li>
  );
}
