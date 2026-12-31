import Image from "next/image";
import { profile } from "@/data/portfolio";

/** Foto di depan kotak biru. Semua posisi dalam persen agar proporsinya tetap:
 *  rambut melewati sisi atas kotak, kedua lengan melewati sisi kiri dan kanan. */
export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-[410/398] w-full max-w-[25.625rem]">
      <div
        aria-hidden="true"
        className="absolute top-[15%] right-[5.6%] -bottom-px left-[10%] rounded-tl-[42%_44%] rounded-tr-[17%] bg-linear-to-b from-hero-box-from to-hero-box-to"
      />

      <svg
        viewBox="0 0 48 48"
        fill="none"
        strokeWidth="5.5"
        strokeLinecap="round"
        aria-hidden="true"
        className="absolute top-[20%] left-[1.5%] w-[11.7%] stroke-primary"
      >
        <path d="m3 39 17 6M15 16l13 14M39 3l5 18" />
      </svg>

      <Image
        src={profile.photo}
        alt={profile.photoAlt}
        width={1199}
        height={1242}
        preload
        fetchPriority="high"
        sizes="(min-width: 1024px) 450px, 90vw"
        className="absolute -bottom-px left-[6.1%] h-auto w-[93.7%] max-w-none"
      />
    </div>
  );
}
