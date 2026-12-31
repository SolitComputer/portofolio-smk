import type { Metadata } from "next";
import { SkillCard } from "@/components/ui/SkillCard";
import { SubPage } from "@/components/ui/SubPage";
import { skills, skillsSection } from "@/data/portfolio";

export const metadata: Metadata = { title: "Keahlian", description: skillsSection.description };

export default function KeahlianPage() {
  return (
    <SubPage section={skillsSection}>
      <ul className="grid gap-4 min-[26rem]:grid-cols-2 lg:grid-cols-4">
        {skills.map((skill) => (
          <SkillCard key={skill.name} skill={skill} />
        ))}
      </ul>
    </SubPage>
  );
}
