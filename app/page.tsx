import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GlowCard } from "@/components/aceternity/GlowCard";
import { Reveal } from "@/components/aceternity/Reveal";
import { Sparkle } from "@/components/aceternity/Sparkle";
import { Counter } from "@/components/aceternity/Counter";
import { CursorGlow } from "@/components/aceternity/CursorGlow";
import { cn } from "@/lib/utils";
import {
  ArrowUpRight,
  Check,
  Code2,
  Cpu,
  Download,
  FolderGit2,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Plus,
} from "lucide-react";

// =====================================================
// DATA DIRI: GANTI BAGIAN YANG ADA TANDA "GANTI"
// =====================================================
const profile = {
  name: "Kaka Riscky Ardhiana",
  firstName: "Kaka Riscky",
  role: "Mahasiswa Informatika",
  campus: "Institut Teknologi Garut (ITG Garut)",
  location: "Garut, Indonesia",
  email: "2406100@itg.ac.id",
  github: "https://github.com/2406100-rgb",
  githubHandle: "2406100-rgb",
  instagram: "https://instagram.com/kakarisckyy", // GANTI jika salah
  instagramHandle: "@kakarisckyy", // GANTI jika salah

  // GANTI: isi dengan nomor WA (awali 62, tanpa 0 dan tanpa +). Kosongkan "" jika tidak mau.
  whatsapp: "085126010700",

  // GANTI: isi "/foto.jpg" setelah file foto ada di folder public. Kosongkan "" untuk memakai inisial.
  photo: "/kaka.jpeg",

  // GANTI: sesuaikan dengan kenyataan (semester, minat, target)
  bio: "Saya Kaka, mahasiswa Informatika di Institut Teknologi Garut. Saya tertarik pada pengembangan web modern dan senang mengubah ide menjadi antarmuka yang rapi serta interaktif. Saat ini saya sedang mendalami Next.js, Tailwind CSS, dan shadcn/ui, serta terbuka untuk kolaborasi proyek dan kesempatan magang.",
};

const repoBase = "https://github.com/2406100-rgb";

const techRow1 = ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Motion", "Lucide"];
const techRow2 = ["JavaScript", "HTML", "CSS", "C++", "Python", "Jupyter", "Git", "GitHub"];

const stats = [
  { to: 10, suffix: "+", label: "Repositori", sub: "di GitHub", rotate: "md:-rotate-6" },
  { to: 41, suffix: "", label: "Kontribusi", sub: "dalam setahun", rotate: "md:rotate-0 md:-translate-y-4" },
  { to: 4, suffix: "", label: "Proyek Unggulan", sub: "ditampilkan di sini", rotate: "md:rotate-6" },
];

// GANTI: sesuaikan deskripsi dengan isi proyek sebenarnya
const projects = [
  {
    no: "01",
    title: "TB Grafika Komputer",
    desc: "Tugas besar mata kuliah Grafika Komputer (kelompok 6, kelas C) yang dibuat dengan C++.",
    tech: ["C++", "Grafika Komputer"],
    icon: Layers,
    href: `${repoBase}/TB-grafkom-kel-6-kelas-C`,
    span: "md:col-span-2",
  },
  {
    no: "02",
    title: "Web Gudang",
    desc: "Website pengelolaan gudang berbasis HTML.",
    tech: ["HTML", "Web"],
    icon: Code2,
    href: `${repoBase}/web-gudang`,
    span: "md:col-span-1",
  },
  {
    no: "03",
    title: "Gudangku",
    desc: "Aplikasi gudang berbasis JavaScript.",
    tech: ["JavaScript", "Web"],
    icon: FolderGit2,
    href: `${repoBase}/gudangku`,
    span: "md:col-span-1",
  },
  {
    no: "04",
    title: "UAS Kecerdasan Buatan",
    desc: "Proyek ujian akhir mata kuliah Kecerdasan Buatan menggunakan Jupyter Notebook.",
    tech: ["Jupyter Notebook", "Python", "AI"],
    icon: Cpu,
    href: `${repoBase}/UAS-kecerdasan-buatan-`,
    span: "md:col-span-2",
  },
];

const skillGroups = [
  {
    title: "Frontend",
    tag: "Fokus utama",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    highlight: false,
  },
  {
    title: "Bahasa Pemrograman",
    tag: "Paling sering dipakai",
    items: ["JavaScript", "HTML & CSS", "C++", "Python"],
    highlight: true,
  },
  {
    title: "Tools",
    tag: "Alur kerja",
    items: ["Git & GitHub", "VS Code", "Jupyter Notebook", "npm"],
    highlight: false,
  },
];

// GANTI: tambah organisasi, kepanitiaan, magang, atau lomba jika ada
const timeline = [
  {
    period: "2024 - Sekarang",
    title: "S1 Informatika",
    place: "Institut Teknologi Garut",
    desc: "Mempelajari pemrograman, grafika komputer, kecerdasan buatan, dan pengembangan web.",
  },
  {
    period: "2026",
    title: "Praktikum Pemrograman Web",
    place: "Institut Teknologi Garut",
    desc: "Membangun website modern dengan Next.js, Tailwind CSS, shadcn/ui, dan Motion.",
  },
];

const faqs = [
  {
    q: "Apa yang sedang saya pelajari sekarang?",
    a: "Saat ini saya fokus pada pengembangan web modern dengan Next.js, Tailwind CSS, shadcn/ui, dan animasi dengan Motion.",
  },
  {
    q: "Apakah terbuka untuk kolaborasi proyek?",
    a: "Ya. Silakan hubungi saya lewat email atau Instagram, lalu ceritakan ide proyeknya.",
  },
  {
    q: "Di mana saya bisa melihat kode proyeknya?",
    a: "Semua proyek ada di GitHub saya. Tiap kartu proyek di atas punya tautan langsung ke repositorinya.",
  },
  {
    q: "Bagaimana cara menghubungi saya?",
    a: "Lewat email kampus, Instagram, atau WhatsApp yang tertera di bagian Tentang Saya.",
  },
];
// =====================================================

const initials = profile.name
  .split(" ")
  .map((w) => w[0])
  .slice(0, 2)
  .join("")
  .toUpperCase();

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

const gradientText =
  "bg-gradient-to-b from-white via-neutral-300 to-neutral-600 bg-clip-text text-transparent";

const contactChip =
  "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-neutral-200 transition-colors hover:bg-white hover:text-black";

const tagChip =
  "inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-300";

export default function HomePage() {
  return (
    <div
      className="relative min-h-screen overflow-hidden bg-black text-neutral-50 selection:bg-white/20"
      style={{ fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif" }}
    >
      <CursorGlow />

      {/* Latar grid */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[800px]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 75% 70% at 50% 0%, black 25%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 70% at 50% 0%, black 25%, transparent 75%)",
        }}
      />
      <div className="pointer-events-none absolute left-1/2 top-[-120px] h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-white/10 blur-[130px]" />

      {/* Navbar */}
      <header className="sticky top-4 z-30 px-4">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between rounded-full border border-white/10 bg-neutral-950/70 px-5 shadow-lg shadow-black/40 backdrop-blur-xl">
          <a href="#" className="flex items-center gap-2 text-base font-bold tracking-tight">
            <Sparkle id="nav-star" className="h-5 w-5" />
            Kaka
          </a>
          <nav className="hidden items-center gap-7 text-sm text-neutral-400 md:flex">
            <a href="#proyek" className="transition-colors hover:text-white">Proyek</a>
            <a href="#keahlian" className="transition-colors hover:text-white">Keahlian</a>
            <a href="#pendidikan" className="transition-colors hover:text-white">Pendidikan</a>
            <a href="#tentang" className="transition-colors hover:text-white">Tentang</a>
            <a href="#faq" className="transition-colors hover:text-white">FAQ</a>
          </nav>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ size: "sm" }),
              "rounded-full bg-white font-semibold text-black hover:bg-neutral-200"
            )}
          >
            <FolderGit2 className="mr-1.5 h-4 w-4" />
            GitHub
          </a>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-6 pb-12 pt-16">
        {/* HERO */}
        <section className="relative pb-24 pt-10 md:pb-32 md:pt-16">
          <Sparkle
            id="hero-star-1"
            className="animate-float pointer-events-none absolute -top-4 right-0 h-40 w-40 opacity-90 drop-shadow-[0_0_40px_rgba(255,255,255,0.25)] md:right-10 md:h-64 md:w-64"
          />
          <Sparkle
            id="hero-star-2"
            className="animate-float-slow pointer-events-none absolute right-24 top-44 h-20 w-20 opacity-80 md:right-64 md:top-56 md:h-28 md:w-28"
          />
          <Sparkle
            id="hero-star-3"
            className="animate-float pointer-events-none absolute right-2 top-72 hidden h-12 w-12 opacity-60 md:block"
          />

          <div className="relative max-w-3xl space-y-8">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-neutral-300 backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Terbuka untuk kolaborasi
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className={cn("text-5xl font-semibold leading-[1.05] tracking-tight md:text-8xl", gradientText)}>
                Hai, saya
                <br />
                {profile.firstName}
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="max-w-xl text-base leading-relaxed text-neutral-400 md:text-lg">
                {profile.role} di {profile.campus}. Saya membangun antarmuka
                web modern dan interaktif dengan Next.js, Tailwind CSS, dan
                shadcn/ui.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#proyek"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "rounded-xl bg-white px-6 font-semibold text-black hover:bg-neutral-200"
                  )}
                >
                  Lihat Karya Proyek
                  <ArrowUpRight className="ml-1.5 h-4 w-4" />
                </a>
                <a
                  href="#tentang"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "rounded-xl border-white/15 bg-neutral-900 px-6 text-neutral-100 hover:bg-neutral-800 hover:text-white"
                  )}
                >
                  Hubungi Saya
                </a>
                {profile.cv && (
                  <a
                    href={profile.cv}
                    download
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "lg" }),
                      "rounded-xl text-neutral-300 hover:bg-white/5 hover:text-white"
                    )}
                  >
                    <Download className="mr-1.5 h-4 w-4" />
                    Unduh CV
                  </a>
                )}
              </div>
            </Reveal>
          </div>
        </section>

        {/* MARQUEE */}
        <section className="space-y-4 pb-28">
          {[
            { items: techRow1, cls: "animate-marquee" },
            { items: techRow2, cls: "animate-marquee-reverse" },
          ].map((row, r) => (
            <div
              key={r}
              className="overflow-hidden"
              style={{
                maskImage:
                  "linear-gradient(90deg, transparent, black 15%, black 85%, transparent)",
                WebkitMaskImage:
                  "linear-gradient(90deg, transparent, black 15%, black 85%, transparent)",
              }}
            >
              <div className={cn(row.cls, "flex w-max gap-4")}>
                {[...row.items, ...row.items].map((t, i) => (
                  <span
                    key={`${t}-${i}`}
                    className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-neutral-300 backdrop-blur"
                  >
                    <Sparkle id={`m-${r}-${i}`} className="h-3 w-3" />
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* PROYEK */}
        <section id="proyek" className="scroll-mt-24 space-y-10 pb-32">
          <Reveal>
            <div className="max-w-xl space-y-3">
              <span className={tagChip}>
                <Sparkle id="tag-1" className="h-3 w-3" /> Portofolio
              </span>
              <h2 className={cn("text-4xl font-semibold tracking-tight md:text-6xl", gradientText)}>
                Proyek yang
                <br />
                Telah Saya Bangun
              </h2>
              <p className="text-neutral-400">
                Beberapa karya dari tugas kuliah hingga eksplorasi pribadi.
                Arahkan kursor ke kartu untuk melihat efeknya.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {projects.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.08} className={item.span}>
                  <GlowCard>
                    <div className="flex h-full min-h-[260px] flex-col justify-between gap-10 p-7">
                      <div className="flex items-start justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                          <IconComponent className="h-5 w-5 text-neutral-200" />
                        </div>
                        <span className="text-5xl font-semibold text-white/10">
                          {item.no}
                        </span>
                      </div>

                      <div className="space-y-5">
                        <div className="space-y-2">
                          <h3 className="text-2xl font-semibold">{item.title}</h3>
                          <p className="text-sm leading-relaxed text-neutral-400">
                            {item.desc}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap gap-1.5">
                            {item.tech.map((t) => (
                              <Badge
                                key={t}
                                variant="outline"
                                className="border-white/10 text-xs text-neutral-300"
                              >
                                {t}
                              </Badge>
                            ))}
                          </div>
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sm font-medium text-white transition-all hover:gap-2"
                          >
                            GitHub
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </GlowCard>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* STATISTIK */}
        <section className="space-y-14 pb-32">
          <Reveal>
            <div className="max-w-xl space-y-3">
              <span className={tagChip}>
                <Sparkle id="tag-2" className="h-3 w-3" /> Pencapaian
              </span>
              <h2 className={cn("text-4xl font-semibold tracking-tight md:text-6xl", gradientText)}>
                Perjalanan dalam
                <br />
                Angka
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1}>
                <div
                  className={cn(
                    "rounded-3xl border border-white/10 bg-gradient-to-b from-neutral-800/60 to-neutral-950 p-8 shadow-2xl shadow-black/50 transition-transform duration-500 hover:rotate-0 hover:scale-[1.03]",
                    s.rotate
                  )}
                >
                  <Sparkle id={`stat-${i}`} className="mb-6 h-8 w-8" />
                  <p className={cn("text-7xl font-semibold tracking-tight", gradientText)}>
                    <Counter to={s.to} suffix={s.suffix} />
                  </p>
                  <p className="mt-3 text-lg font-medium text-neutral-200">{s.label}</p>
                  <p className="text-sm text-neutral-500">{s.sub}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* KEAHLIAN */}
        <section id="keahlian" className="scroll-mt-24 space-y-10 pb-32">
          <Reveal>
            <div className="mx-auto max-w-xl space-y-3 text-center">
              <span className={tagChip}>
                <Sparkle id="tag-3" className="h-3 w-3" /> Keahlian
              </span>
              <h2 className={cn("text-4xl font-semibold tracking-tight md:text-6xl", gradientText)}>
                Teknologi yang
                <br />
                Saya Kuasai
              </h2>
            </div>
          </Reveal>

          <div className="mx-auto grid max-w-4xl grid-cols-1 items-stretch gap-4 md:grid-cols-3">
            {skillGroups.map((g, i) => (
              <Reveal key={g.title} delay={i * 0.1} className="h-full">
                <div
                  className={cn(
                    "flex h-full flex-col gap-6 rounded-3xl border p-7 transition-transform duration-300 hover:-translate-y-1",
                    g.highlight
                      ? "border-white bg-white text-black md:scale-105"
                      : "border-white/10 bg-neutral-900/60 text-neutral-100"
                  )}
                >
                  <div className="space-y-1">
                    <p className="text-xs text-neutral-500">{g.tag}</p>
                    <h3 className="text-2xl font-semibold">{g.title}</h3>
                  </div>
                  <ul className="space-y-3 text-sm">
                    {g.items.map((it) => (
                      <li key={it} className="flex items-center gap-2.5">
                        <Check
                          className={cn(
                            "h-4 w-4",
                            g.highlight ? "text-black" : "text-neutral-400"
                          )}
                        />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* PENDIDIKAN */}
        <section id="pendidikan" className="mx-auto max-w-3xl scroll-mt-24 space-y-10 pb-32">
          <Reveal>
            <div className="space-y-3">
              <span className={tagChip}>
                <Sparkle id="tag-6" className="h-3 w-3" /> Perjalanan
              </span>
              <h2 className={cn("text-4xl font-semibold tracking-tight md:text-6xl", gradientText)}>
                Pendidikan &amp; Pengalaman
              </h2>
            </div>
          </Reveal>

          <div className="relative space-y-8 border-l border-white/10 pl-8">
            {timeline.map((t, i) => (
              <Reveal key={t.title} delay={i * 0.08}>
                <div className="relative">
                  <span className="absolute -left-[41px] top-1 flex h-5 w-5 items-center justify-center rounded-full border border-white/20 bg-black">
                    <span className="h-2 w-2 rounded-full bg-white" />
                  </span>
                  <p className="text-xs text-neutral-500">{t.period}</p>
                  <h3 className="text-xl font-semibold">{t.title}</h3>
                  <p className="text-sm text-neutral-300">{t.place}</p>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">{t.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* TENTANG */}
        <section id="tentang" className="scroll-mt-24 space-y-10 pb-32">
          <Reveal>
            <div className="max-w-xl space-y-3">
              <span className={tagChip}>
                <Sparkle id="tag-4" className="h-3 w-3" /> Profil
              </span>
              <h2 className={cn("text-4xl font-semibold tracking-tight md:text-6xl", gradientText)}>
                Tentang Saya
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <GlowCard>
              <div className="flex flex-col items-center gap-10 p-8 md:flex-row md:items-start md:p-10">
                <div className="relative shrink-0">
                  <div className="absolute inset-0 rounded-full bg-white/30 blur-2xl" />
                  {profile.photo ? (
                    <img
                      src={profile.photo}
                      alt={profile.name}
                      className="relative h-36 w-36 rounded-full object-cover ring-4 ring-white/10"
                    />
                  ) : (
                    <div className="relative flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-br from-white via-neutral-400 to-neutral-700 text-5xl font-bold text-black ring-4 ring-white/10">
                      {initials}
                    </div>
                  )}
                </div>

                <div className="w-full space-y-6 text-center md:text-left">
                  <div>
                    <h3 className="text-3xl font-semibold">{profile.name}</h3>
                    <p className="text-neutral-400">{profile.role}</p>
                  </div>

                  <p className="leading-relaxed text-neutral-400">{profile.bio}</p>

                  <div className="flex flex-col gap-2 text-sm text-neutral-300 md:flex-row md:flex-wrap md:gap-x-6">
                    <span className="flex items-center justify-center gap-2 md:justify-start">
                      <GraduationCap className="h-4 w-4 text-neutral-400" />
                      {profile.campus}
                    </span>
                    <span className="flex items-center justify-center gap-2 md:justify-start">
                      <MapPin className="h-4 w-4 text-neutral-400" />
                      {profile.location}
                    </span>
                  </div>

                  <div className="flex flex-wrap justify-center gap-3 md:justify-start">
                    <a href={`mailto:${profile.email}`} className={contactChip}>
                      <Mail className="h-4 w-4" />
                      {profile.email}
                    </a>
                    <a
                      href={profile.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={contactChip}
                    >
                      <InstagramIcon className="h-4 w-4" />
                      {profile.instagramHandle}
                    </a>
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={contactChip}
                    >
                      <FolderGit2 className="h-4 w-4" />
                      {profile.githubHandle}
                    </a>
                    {profile.whatsapp && (
                      <a
                        href={`https://wa.me/${profile.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={contactChip}
                      >
                        <MessageCircle className="h-4 w-4" />
                        WhatsApp
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </GlowCard>
          </Reveal>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-2xl scroll-mt-24 space-y-10 pb-24">
          <Reveal>
            <div className="space-y-3 text-center">
              <span className={tagChip}>
                <Sparkle id="tag-5" className="h-3 w-3" /> FAQ
              </span>
              <h2 className={cn("text-4xl font-semibold tracking-tight md:text-5xl", gradientText)}>
                Pertanyaan Umum
              </h2>
            </div>
          </Reveal>

          <div className="space-y-3">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.06}>
                <details className="group rounded-2xl border border-white/10 bg-neutral-900/60 px-6 py-4 transition-colors open:bg-neutral-800/60 hover:border-white/20">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <Plus className="h-4 w-4 shrink-0 text-neutral-400 transition-transform duration-300 group-open:rotate-45" />
                  </summary>
                  <p className="pt-3 text-sm leading-relaxed text-neutral-400">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 overflow-hidden border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-xs text-neutral-500 sm:flex-row">
          <span>© 2026 {profile.name}</span>
          <span>Dibuat dengan Next.js, shadcn/ui, Lucide, dan Motion</span>
        </div>
        <p
          className="select-none whitespace-nowrap text-center text-[22vw] font-black leading-[0.8] tracking-tighter text-transparent"
          style={{
            WebkitTextStroke: "2px rgba(255,255,255,0.18)",
            maskImage: "linear-gradient(to bottom, black 30%, transparent 95%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 30%, transparent 95%)",
          }}
        >
          KAKA
        </p>
      </footer>
    </div>
  );
}