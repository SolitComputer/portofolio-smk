import type { Skill } from "@/data/portfolio";
import { skillIcons } from "./Icons";

export function SkillCard({ skill }: { skill: Skill }) {
  const Icon = skillIcons[skill.icon];
  return (
    <li className="flex min-h-36 flex-col items-center justify-center gap-3 rounded-[1.1rem] border border-edge bg-white p-4 shadow-soft transition duration-200 hover:-translate-y-1 hover:shadow-lift lg:min-h-[7.7rem] lg:p-2">
      <Icon className="h-[2.35rem] w-auto" />
      {/* w-min memecah nama jadi satu kata per baris; "& Kata" dijaga tetap menyatu */}
      <h3 className="w-min text-center text-[0.95rem] leading-tight font-medium lg:text-[0.88rem]">
        {skill.name.replace("& ", "&\u00a0")}
      </h3>
    </li>
  );
}
