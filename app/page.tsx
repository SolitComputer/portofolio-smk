import { Hero } from "@/components/sections/Hero";
import { Keahlian } from "@/components/sections/Keahlian";
import { Kontak } from "@/components/sections/Kontak";
import { Pengalaman } from "@/components/sections/Pengalaman";
import { Proyek } from "@/components/sections/Proyek";
import { Tentang } from "@/components/sections/Tentang";

export default function Home() {
  return (
    <>
      <Hero />
      <Tentang />
      <Keahlian />
      <Proyek />
      <Pengalaman />
      <Kontak />
    </>
  );
}
