import type { Metadata, Viewport } from "next";
import { Caveat, Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { profile } from "@/data/portfolio";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat" });

export const metadata: Metadata = {
  title: {
    default: `${profile.name} | Portofolio Siswa ${profile.school}`,
    template: `%s | ${profile.name}`,
  },
  description: `Portofolio ${profile.name}, ${profile.role} jurusan ${profile.major}. ${profile.tagline}`,
};

export const viewport: Viewport = { themeColor: "#fbfbfd", colorScheme: "light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${jakarta.variable} ${caveat.variable}`}
    >
      <body className="font-sans antialiased">
        <a
          href="#konten"
          className="sr-only z-60 rounded-full bg-primary px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Lewati ke isi
        </a>
        <Navbar />
        <main id="konten">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
