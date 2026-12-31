import type { Metadata } from "next";
import { experienceIcons } from "@/components/ui/Icons";
import { SubPage } from "@/components/ui/SubPage";
import { experiences, experienceSection } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Pengalaman",
  description: experienceSection.description,
};

export default function PengalamanPage() {
  return (
    <SubPage section={experienceSection}>
      <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {experiences.map((item) => {
          const Icon = experienceIcons[item.icon];
          return (
            <li
              key={item.title}
              className="rounded-3xl border border-edge bg-white p-6 shadow-soft"
            >
              <span className="grid size-14 place-items-center rounded-full bg-timeline-icon text-primary">
                <Icon className="size-8" />
              </span>
              <h2 className="mt-4 text-lg font-bold">{item.title}</h2>
              {item.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </li>
          );
        })}
      </ol>
    </SubPage>
  );
}
