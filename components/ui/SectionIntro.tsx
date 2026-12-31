import { ArrowRight } from "lucide-react";
import type { SectionText } from "@/data/portfolio";
import { Button } from "./Button";
import { SectionHeading } from "./SectionHeading";

/** Kolom kiri section: label, judul, deskripsi, dan tombol. */
export function SectionIntro({ section, balance }: { section: SectionText; balance?: boolean }) {
  return (
    <div className="lg:pl-[0.55rem]">
      <SectionHeading label={section.label} title={section.title} />
      <p
        className={`mt-2 max-w-md leading-relaxed lg:mt-1.5 lg:max-w-[14.8rem] lg:text-[0.8rem] lg:leading-[1.35] ${balance ? "lg:text-balance" : ""}`}
      >
        {section.description}
      </p>
      <Button href={section.button.href} className="mt-4 lg:mt-3">
        {section.button.text}
        <ArrowRight aria-hidden="true" className="size-4" />
      </Button>
    </div>
  );
}
