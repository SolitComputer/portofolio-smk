import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import type { SectionText } from "@/data/portfolio";
import { Button } from "./Button";
import { SectionHeading } from "./SectionHeading";

/** Kerangka halaman /keahlian, /proyek, dan /pengalaman. */
export function SubPage({ section, children }: { section: SectionText; children: ReactNode }) {
  return (
    <div className="-mt-17 min-h-[80vh] bg-linear-to-b from-chip to-page to-60% pt-24 pb-16">
      <div className="wrap">
        <Button href="/" variant="outline">
          <ArrowLeft aria-hidden="true" className="size-4" />
          Kembali ke Beranda
        </Button>
        <div className="mt-8 mb-8">
          <SectionHeading as="h1" label={section.label} title={section.title} />
          <p className="mt-2 max-w-xl">{section.description}</p>
        </div>
        {children}
      </div>
    </div>
  );
}
