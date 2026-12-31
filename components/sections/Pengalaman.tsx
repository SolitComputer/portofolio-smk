import { experienceIcons } from "@/components/ui/Icons";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { experiences, experienceSection } from "@/data/portfolio";

/** Garis mendatar (tablet dan desktop) dengan ujung bulat. */
function HorizontalLine({ first }: { first: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute top-[1.15rem] left-[3.7rem] hidden h-0.5 rounded-full bg-timeline-line md:block ${
        first ? "right-[0.9rem]" : "right-[1.1rem]"
      }`}
    >
      {first && <span className="absolute -top-1 left-0.5 size-2.5 rounded-full bg-timeline-dot" />}
      <span className="absolute -top-1 right-0 size-2.5 rounded-full bg-timeline-dot" />
    </span>
  );
}

export function Pengalaman() {
  return (
    <section id="pengalaman" className="pt-12 pb-16 lg:pt-3.5 lg:pb-7">
      <div className="reveal wrap grid gap-10 lg:grid-cols-[19.4rem_1fr] lg:gap-0">
        <SectionIntro section={experienceSection} />

        <ol className="md:grid md:grid-cols-[17fr_15.5fr_7.2fr] lg:pt-[0.4rem]">
          {experiences.map((item, index) => {
            const Icon = experienceIcons[item.icon];
            const isFirst = index === 0;
            const isLast = index === experiences.length - 1;
            return (
              <li
                key={item.title}
                className={`relative flex gap-4 pb-8 last:pb-0 md:pb-0 ${
                  isFirst ? "md:gap-3" : "md:block"
                }`}
              >
                {!isLast && (
                  <>
                    <span
                      aria-hidden="true"
                      className="absolute top-14 bottom-1 left-[1.45rem] w-0.5 rounded-full bg-timeline-line md:hidden"
                    />
                    <HorizontalLine first={isFirst} />
                  </>
                )}
                <span
                  className={`grid size-12 shrink-0 place-items-center rounded-full bg-timeline-icon text-primary ${
                    isFirst ? "md:mt-2" : "md:-mt-1"
                  }`}
                >
                  <Icon className={isFirst ? "size-9" : "size-7"} />
                </span>
                <div
                  className={`lg:text-[0.8rem] lg:leading-[1.36] ${isFirst ? "md:pt-9" : "md:pt-1"}`}
                >
                  <h3 className="font-bold lg:text-[0.86rem]">{item.title}</h3>
                  {item.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
