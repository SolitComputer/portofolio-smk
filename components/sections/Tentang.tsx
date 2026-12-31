import Image from "next/image";
import { ChartIcon, chipIcons } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { about } from "@/data/portfolio";

export function Tentang() {
  return (
    <section id="tentang" className="bg-about py-12 lg:py-7">
      <div className="reveal wrap grid items-center gap-8 md:grid-cols-2 lg:grid-cols-[18.75rem_1fr] lg:gap-9">
        <div className="relative aspect-[8/5] overflow-hidden rounded-[1.4rem] md:self-start">
          <Image
            src={about.image}
            alt={about.imageAlt}
            fill
            sizes="(min-width: 1024px) 352px, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
          <span className="absolute bottom-2.5 left-3.5 grid size-12 place-items-center rounded-xl bg-icon-box text-white lg:size-[2.8rem]">
            <ChartIcon className="size-6" />
          </span>
        </div>

        <div>
          <SectionHeading title={about.title} />
          <p className="mt-2 leading-relaxed lg:mt-1.5 lg:max-w-[24.5rem] lg:text-[0.84rem] lg:leading-[1.42]">
            {about.description}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {about.chips.map((chip) => {
              const Icon = chipIcons[chip.icon];
              return (
                <li
                  key={chip.text}
                  className="flex items-center gap-2.5 rounded-xl bg-chip px-3 py-2 text-sm leading-tight font-medium text-heading lg:min-h-[2.4rem] lg:text-[0.7rem]"
                >
                  <Icon className="size-5 shrink-0 text-primary" />
                  {chip.text}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
