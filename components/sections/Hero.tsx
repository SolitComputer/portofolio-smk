import { ArrowDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HeroVisual } from "@/components/ui/HeroVisual";
import { MailIcon } from "@/components/ui/Icons";
import { profile } from "@/data/portfolio";

export function Hero() {
  return (
    <section id="beranda" className="relative isolate -mt-17 overflow-clip bg-page lg:h-[28.4rem]">
      {/* Gelombang di tepi kanan. Di desktop, sisi kirinya selalu mulai dari belakang foto. */}
      <svg
        viewBox="0 0 300 454"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute top-0 right-0 -z-10 h-full w-[36%] lg:w-[calc(50%-13.25rem)]"
      >
        <path
          d="M100 0C70 22 48 48 44 84c-5 50 24 96 74 104 44 7 62-6 82-28 26-28 60-49 100-50V0z"
          className="fill-hero-wave-top"
        />
        <path
          d="M300 299c-22-12-42-20-64-20-60 0-100 60-126 175h190z"
          className="fill-hero-wave-middle"
        />
        <path
          d="M300 351c-32 8-50 40-78 58-24 16-52 32-92 45h170z"
          className="fill-hero-wave-bottom"
        />
      </svg>

      <div className="wrap relative pt-24 lg:h-full lg:pt-[7.1rem] lg:pl-[3.7rem]">
        <div className="relative z-10 lg:w-[24rem]">
          <p className="inline-flex items-center gap-2 rounded-full bg-badge px-3.5 py-1.5 text-sm font-semibold text-heading lg:text-[0.8rem]">
            <span aria-hidden="true">👋</span>
            {profile.greeting}
          </p>

          <h1 className="mt-2 w-fit text-[5.5rem] leading-none font-extrabold tracking-[-0.055em] lg:mt-1 lg:text-[5.7rem]">
            {profile.name}
          </h1>

          <p className="mt-3 text-2xl leading-[1.25] font-bold tracking-[-0.03em] text-heading lg:mt-1 lg:text-[1.5rem]">
            {profile.role}
            <br />
            Jurusan <span className="text-accent">{profile.major}</span>
          </p>
          <p className="mt-4 max-w-sm leading-relaxed lg:max-w-[18rem] lg:text-[0.9rem] lg:leading-[1.45]">
            {profile.tagline}
          </p>

          <div className="mt-6 flex flex-wrap gap-3 max-sm:gap-2 lg:mt-5">
            <Button href="/#kontak" size="lg">
              <MailIcon className="size-4" />
              Hubungi Saya
              <ArrowRight aria-hidden="true" className="size-4" />
            </Button>
            <Button href="/#proyek" variant="outline" size="lg">
              Lihat Portofolio
              <ArrowDown aria-hidden="true" className="size-4" />
            </Button>
          </div>
        </div>

        <div className="mt-10 lg:absolute lg:right-[4.6rem] lg:bottom-0 lg:mt-0 lg:w-[25.625rem]">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
