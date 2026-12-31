import { GraduationIcon } from "@/components/ui/Icons";
import { footer, profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="relative bg-footer text-sm font-medium text-heading lg:text-[0.77rem]">
      <div className="wrap flex flex-col items-center justify-between gap-4 py-6 text-center sm:flex-row lg:h-[5.2rem] lg:py-0 lg:pb-2">
        <p className="flex items-center gap-3 lg:gap-4">
          <GraduationIcon className="size-10 text-primary" />
          <span>
            <strong className="font-bold">{profile.name}</strong>
            <span className="mx-2 text-accent">•</span>
            {footer.tagline}
          </span>
        </p>
        <p>
          © {footer.year}. Dibuat oleh <span className="font-semibold text-accent">Soldev</span>
        </p>
      </div>
    </footer>
  );
}
