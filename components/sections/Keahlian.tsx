import { SectionIntro } from "@/components/ui/SectionIntro";
import { SkillCard } from "@/components/ui/SkillCard";
import { skills, skillsSection } from "@/data/portfolio";

export function Keahlian() {
  return (
    <section id="keahlian" className="py-10 lg:pt-[1.1rem] lg:pb-[0.8rem]">
      <div className="reveal wrap grid gap-8 lg:grid-cols-[14.9rem_1fr] lg:gap-4">
        <SectionIntro section={skillsSection} balance />
        <ul className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          {skills.map((skill) => (
            <SkillCard key={skill.name} skill={skill} />
          ))}
        </ul>
      </div>
    </section>
  );
}
