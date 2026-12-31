import Link from "next/link";
import type { ReactNode } from "react";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold whitespace-nowrap transition duration-200 hover:-translate-y-0.5 active:translate-y-0 sm:px-5 ";

const variants = {
  solid:
    "bg-linear-to-r from-primary to-primary-end text-white shadow-soft hover:shadow-lift hover:brightness-125",
  outline: "border-[1.5px] border-primary bg-white/70 text-primary hover:bg-chip",
};

const sizes = {
  sm: "lg:min-h-[2.1rem] lg:px-4 lg:text-[0.75rem]",
  lg: "lg:min-h-[2.5rem] lg:px-5 lg:text-[0.8rem]",
};

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  /** Unduh file, bukan pindah halaman. */
  download?: boolean;
  className?: string;
};

export function Button({
  href,
  children,
  variant = "solid",
  size = "sm",
  download,
  className = "",
}: ButtonProps) {
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if (download) {
    return (
      <a href={href} download className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
