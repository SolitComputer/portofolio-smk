type SectionHeadingProps = {
  /** Tanpa label, yang tampil hanya garis pendek di atas judul. */
  label?: string;
  title: string;
  as?: "h1" | "h2";
};

export function SectionHeading({ label, title, as: Title = "h2" }: SectionHeadingProps) {
  const line = <span aria-hidden="true" className="block h-[0.15rem] w-6 rounded-full bg-accent" />;

  return (
    <>
      {label ? (
        <p className="flex items-center gap-2 text-sm font-semibold text-accent lg:text-[0.75rem]">
          {line}
          {label}
        </p>
      ) : (
        line
      )}
      <Title
        className={`text-3xl leading-tight font-bold tracking-[-0.035em] lg:text-[1.75rem] ${label ? "mt-1" : "mt-2.5"}`}
      >
        {title}
      </Title>
    </>
  );
}
