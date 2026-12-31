"use client";

import { Download, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { GraduationIcon } from "@/components/ui/Icons";
import { navigation, profile } from "@/data/portfolio";

/** Section yang sedang dibaca. Garis acuannya turun dari atas ke bawah layar
 *  seiring scroll, sehingga section pendek di ujung halaman tetap kebagian. */
function findActiveSection() {
  const viewport = window.innerHeight;
  const maxScroll = document.documentElement.scrollHeight - viewport;
  const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  const line = Math.max(viewport * Math.min(progress, 1), 120);

  let current = navigation[0].id;
  for (const { id } of navigation) {
    const section = document.getElementById(id);
    if (section && section.getBoundingClientRect().top <= line) current = id;
  }
  return current;
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [section, setSection] = useState(navigation[0].id);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDetailsElement>(null);
  // Menu yang baru diklik tetap aktif sampai pengguna menggulir sendiri.
  const lockedRef = useRef(false);

  const active = isHome ? section : pathname.slice(1);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      if (isHome && !lockedRef.current) setSection(findActiveSection());
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const unlock = () => {
      lockedRef.current = false;
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menuRef.current?.open) {
        menuRef.current.open = false;
        menuRef.current.querySelector("summary")?.focus();
      }
      if (event.key !== "Enter") unlock();
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("wheel", unlock, { passive: true });
    window.addEventListener("touchmove", unlock, { passive: true });
    window.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("wheel", unlock);
      window.removeEventListener("touchmove", unlock);
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isHome]);

  const closeMenu = () => {
    if (menuRef.current) menuRef.current.open = false;
  };

  const select = (id: string) => {
    lockedRef.current = true;
    setSection(id);
    closeMenu();
  };

  const links = (itemClass: string) =>
    navigation.map(({ id, label }) => (
      <li key={id}>
        <Link
          href={`/#${id}`}
          onClick={() => select(id)}
          aria-current={active === id ? (isHome ? "location" : "page") : undefined}
          className={`${itemClass} relative rounded-md font-semibold transition-colors duration-200 ${
            active === id
              ? "text-accent after:absolute after:bottom-0 after:h-0.5 after:rounded-full after:bg-accent"
              : "text-heading hover:text-accent"
          }`}
        >
          {label}
        </Link>
      </li>
    ));

  return (
    <header
      data-navbar
      className={`sticky top-0 z-50 transition duration-300 ${
        scrolled ? "bg-page/90 shadow-soft backdrop-blur-md" : ""
      }`}
    >
      <noscript>
        <style>{`[data-navbar]{background:#fbfbfd}`}</style>
      </noscript>
      <div className="wrap flex h-17 items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        <Link
          href="/#beranda"
          onClick={() => select(navigation[0].id)}
          className="flex items-center gap-2.5 rounded-lg text-[0.95rem] font-bold tracking-tight text-heading lg:text-[0.88rem]"
        >
          <GraduationIcon className="size-10 text-primary" />
          {profile.school}
        </Link>

        <nav aria-label="Navigasi utama" className="hidden lg:block">
          <ul className="flex items-center gap-[1.1rem]">
            {links("block px-[0.55rem] py-1.5 text-[0.77rem] after:inset-x-0")}
          </ul>
        </nav>

        <Button href={profile.cv} download className="justify-self-end max-lg:hidden">
          <Download aria-hidden="true" className="size-4" />
          Download CV
        </Button>

        {/* <details> membuat menu HP tetap bisa dibuka walau JavaScript mati */}
        <details ref={menuRef} className="group lg:hidden">
          <summary
            aria-label="Menu navigasi"
            className="grid size-11 cursor-pointer list-none place-items-center rounded-full bg-badge text-primary [&::-webkit-details-marker]:hidden"
          >
            <Menu aria-hidden="true" className="size-5 group-open:hidden" />
            <X aria-hidden="true" className="hidden size-5 group-open:block" />
          </summary>
          <nav
            aria-label="Navigasi utama"
            className="absolute inset-x-4 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto rounded-3xl border border-edge bg-white p-4 shadow-lift"
          >
            <ul className="grid gap-1">{links("block px-5 py-3 after:inset-x-5")}</ul>
            <Button href={profile.cv} download className="mt-3 w-full">
              <Download aria-hidden="true" className="size-4" />
              Download CV
            </Button>
          </nav>
        </details>
      </div>
    </header>
  );
}
