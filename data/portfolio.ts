/**
 * Semua isi website ada di file ini.
 * Ubah teks, kontak, link, skill, proyek, dan pengalaman cukup dari sini.
 */

export type NavItem = { id: string; label: string };

export type SocialIcon = "whatsapp" | "instagram" | "youtube" | "github" | "email";
export type SocialLink = { icon: SocialIcon; label: string; href: string };

export type ChipIcon = "school" | "class" | "location";
export type Chip = { icon: ChipIcon; text: string };

export type SkillIcon = "calculator" | "spreadsheet" | "document" | "monitor";
export type Skill = { icon: SkillIcon; name: string };

export type Project = {
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type ExperienceIcon = "school" | "briefcase" | "trophy";
export type Experience = { icon: ExperienceIcon; title: string; lines: string[] };

export type SectionText = {
  label: string;
  title: string;
  description: string;
  button: { text: string; href: string };
};

export const profile = {
  name: "Farhan",
  school: "SMK Sejahtera Jaya",
  major: "Akuntansi",
  greeting: "Halo, Saya",
  role: "Siswa SMK Sejahtera Jaya",
  tagline: "Belajar, Berkarya, dan Berkontribusi melalui ilmu Akuntansi dan Teknologi.",
  photo: "/images/dami.png",
  photoAlt: "Foto Farhan mengenakan seragam putih abu-abu dan ransel",
  cv: "/cv-dami.pdf",
};

export const navigation: NavItem[] = [
  { id: "beranda", label: "Beranda" },
  { id: "tentang", label: "Tentang" },
  { id: "proyek", label: "Proyek" },
  { id: "pengalaman", label: "Pengalaman" },
  { id: "kontak", label: "Kontak" },
];

export const about = {
  title: "Tentang Saya",
  description:
    "Saya adalah siswa SMK Sejahtera Jaya dengan jurusan Akuntansi. Saya memiliki ketertarikan di bidang keuangan, administrasi, dan teknologi, serta selalu berusaha mengembangkan diri untuk masa depan yang lebih baik.",
  image: "/images/tentang.jpg",
  imageAlt: "Meja belajar dengan kalkulator, laporan keuangan, pulpen, dan laptop",
  chips: [
    { icon: "school", text: "SMK Sejahtera Jaya" },
    { icon: "class", text: "Kelas 12 (Akuntansi)" },
    { icon: "location", text: "Depok, Jawa Barat" },
  ] satisfies Chip[],
};

export const skillsSection: SectionText = {
  label: "Keahlian Saya",
  title: "Keahlian",
  description: "Beberapa keterampilan yang saya kuasai selama di SMK.",
  button: { text: "Lihat Semua Skill", href: "/keahlian" },
};

export const skills: Skill[] = [
  { icon: "calculator", name: "Akuntansi & Keuangan" },
  { icon: "spreadsheet", name: "Microsoft Excel" },
  { icon: "document", name: "Administrasi Perkantoran" },
  { icon: "monitor", name: "Pengoperasian Komputer" },
];

export const projectsSection: SectionText = {
  label: "Proyek & Karya",
  title: "Proyek Saya",
  description: "Beberapa hasil karya dan tugas yang pernah saya kerjakan selama sekolah.",
  button: { text: "Lihat Semua Proyek", href: "/proyek" },
};

export const projects: Project[] = [
  {
    slug: "laporan-keuangan-sederhana",
    title: "Laporan Keuangan Sederhana",
    description: "Pembukuan keuangan menggunakan Excel.",
    image: "/images/proyek-1.jpg",
    imageAlt: "Lembar laporan keuangan dengan grafik batang dan pulpen",
  },
  // TODO: data dummy, ganti dengan proyek asli
  {
    slug: "kartu-persediaan-barang",
    title: "Kartu Persediaan Barang",
    description: "Pencatatan stok masuk dan keluar dengan Excel.",
    image: "/images/persediaan-barang.jpg",
    imageAlt: "Laptop menampilkan tabel persediaan barang dan grafik sisa stok",
  },
  {
    slug: "analisis-laporan-keuangan",
    title: "Analisis Laporan Keuangan",
    description: "Analisis dan penyusunan laporan keuangan.",
    image: "/images/proyek-3.jpg",
    imageAlt: "Lembar analisis keuangan dengan diagram lingkaran dan kalkulator",
  },
];

export const experienceSection: SectionText = {
  label: "Pengalaman",
  title: "Pengalaman Saya",
  description: "Pengalaman yang telah saya dapatkan selama di bangku sekolah.",
  button: { text: "Lihat Detail", href: "/pengalaman" },
};

export const experiences: Experience[] = [
  {
    icon: "school",
    title: "2023 – Sekarang",
    lines: ["Siswa SMK Sejahtera Jaya", "Jurusan Akuntansi"],
  },
  // TODO: data dummy, ganti dengan tempat PKL asli
  { icon: "briefcase", title: "PKL", lines: ["Di PT Makmur Jaya", "(Jakarta)"] },
  { icon: "trophy", title: "Panitia Kegiatan", lines: ["OSIS Sekolah"] },
];

// TODO: ganti dengan email asli (yang sekarang masih contoh).
const email = "farhan.smksejahtera@gmail.com";
// TODO: ganti dengan nomor HP/WhatsApp asli (yang sekarang masih contoh).
const phone = "0857-1234-5678";

/** "0857-1234-5678" menjadi "6285712345678" */
const phoneInternational = phone.replace(/\D/g, "").replace(/^0/, "62");

export const contact = {
  title: "Hubungi Saya",
  description:
    "Jika ada pertanyaan atau ingin bekerja sama, silakan hubungi saya melalui kontak berikut.",
  email: { text: email, href: `mailto:${email}` },
  phone: { text: phone, href: `tel:+${phoneInternational}` },
  location: "Depok, Jawa Barat",
  thanks: "Terima Kasih!",
};

export const socialLinks: SocialLink[] = [
  // Otomatis mengikuti nomor HP di atas.
  { icon: "whatsapp", label: "WhatsApp", href: `https://wa.me/${phoneInternational}` },
  // TODO: ganti dengan link profil Instagram (sekarang baru halaman depan Instagram).
  { icon: "instagram", label: "Instagram", href: "https://www.instagram.com/" },
  // TODO: ganti dengan link channel YouTube (sekarang baru halaman depan YouTube).
  { icon: "youtube", label: "YouTube", href: "https://www.youtube.com/" },
  // TODO: ganti dengan link profil GitHub (sekarang baru halaman depan GitHub).
  { icon: "github", label: "GitHub", href: "https://github.com/" },
  // Otomatis mengikuti email di atas.
  { icon: "email", label: "Email", href: `mailto:${email}` },
];

export const footer = {
  tagline: "Portofolio Siswa",
  year: 2026,
};
