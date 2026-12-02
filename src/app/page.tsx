import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSlider } from "@/components/HeroSlider";
import { NewsletterCard } from "@/components/NewsletterCard";
import { Reveal } from "@/components/Reveal";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { FOUNDATION_INFO } from "@/lib/foundation";
import { ensureSeeded, DEFAULT_PROGRAMS, DEFAULT_MEDIA_ITEMS } from "@/lib/seed";
import { connectDB } from "@/lib/mongodb";
import { Program } from "@/models/Program";
import { MediaItem } from "@/models/MediaItem";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  FileCheck2,
  HeartHandshake,
  HeartPulse,
  MapPin,
  PackageCheck,
  PlayCircle,
  ShieldCheck,
  Trophy,
  Users,
} from "lucide-react";

export const dynamic = "force-dynamic";

async function getHomeData() {
  try {
    const dbOk = await ensureSeeded();
    if (!dbOk) {
      return {
        programs: DEFAULT_PROGRAMS.map((p, i) => ({ ...p, _id: `seed-${i}` })),
        media: DEFAULT_MEDIA_ITEMS.map((m, i) => ({ ...m, _id: `media-${i}` })),
      };
    }
    await connectDB();
    const [programs, media] = await Promise.all([
      Program.find({}).sort({ featured: -1, createdAt: -1 }).limit(4).lean(),
      MediaItem.find({}).sort({ createdAt: -1 }).limit(4).lean(),
    ]);
    return { programs, media };
  } catch (err) {
    console.warn("[HomePage] Falling back to default seed data:", (err as Error).message);
    return {
      programs: DEFAULT_PROGRAMS.map((p, i) => ({ ...p, _id: `seed-${i}` })),
      media: DEFAULT_MEDIA_ITEMS.map((m, i) => ({ ...m, _id: `media-${i}` })),
    };
  }
}

const CIRCULAR_PILLARS = [
  {
    label: "Education",
    href: "/programs?category=Education+%26+Literacy",
    icon: BookOpen,
    bg: "bg-[#D9383A]",
  },
  {
    label: "Health",
    href: "/programs?category=Medical+Aid",
    icon: HeartPulse,
    bg: "bg-[#2E8B57]",
  },
  {
    label: "Ration Relief",
    href: "/programs?category=Ration+%26+Relief",
    icon: PackageCheck,
    bg: "bg-[#9F1D35]",
  },
  {
    label: "Vocational",
    href: "/programs?category=Vocational+Training",
    icon: Briefcase,
    bg: "bg-[#1D70B8]",
  },
  {
    label: "Women",
    href: "/programs?category=Women+Empowerment",
    icon: Users,
    bg: "bg-[#E65100]",
  },
  {
    label: "Youth & Sports",
    href: "/programs?category=Youth+%26+Sports",
    icon: Trophy,
    bg: "bg-[#081F44]",
  },
  {
    label: "CSR-1",
    href: "/contact?type=csr",
    icon: Building2,
    bg: "bg-[#D97706]",
  },
  {
    label: "Transparency",
    href: "/transparency",
    icon: FileCheck2,
    bg: "bg-[#155E56]",
  },
];

const MARQUEE_ITEMS = [
  "Section 8 Non-Profit (CIN: U85310DL2022NPL406323)",
  "80G Tax Exemption (URN: AAQCM3113PF20241)",
  "12A Registered (URN: AAQCM3113PE20241)",
  "MCA CSR-1 Approved (CSR00121535)",
  "NITI Aayog NGO Darpan (DL/2023/0346354)",
  "Active Centres: Old Mustafabad · Karawal Nagar · Ghaziabad · Bharatpur",
];

export default async function HomePage() {
  const { programs, media } = await getHomeData();

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF7EF]">
      <Navbar />

      <main className="flex-1">
        {/* 1. Colorful Circular Focus-Pillar Strip */}
        <section className="bg-white/90 border-b border-[#EAE2D3]">
          <div className="max-w-5xl mx-auto px-4 py-4">
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 sm:gap-4 text-center">
              {CIRCULAR_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="group flex flex-col items-center gap-1.5"
                  >
                    <div
                      className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full ${item.bg} text-white flex items-center justify-center shadow-xs group-hover:scale-110 group-hover:-translate-y-0.5 transition-all duration-300`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-semibold text-[#1E293B] group-hover:text-[#081F44] leading-tight">
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* 2. Centered Rounded-3xl Hero Carousel (Ken Burns Motion) */}
        <HeroSlider />

        {/* Mint-Green Leadership & Mission Quote Card (Reliance Foundation 00:03 Style) */}
        <Reveal className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
          <div className="relative overflow-hidden bg-[#D4F0E3] rounded-3xl p-7 sm:p-10 border border-[#BEE5D3] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="pointer-events-none absolute -right-12 -bottom-12 w-56 h-56 rounded-full bg-[#155E56]/10 animate-float-slow" />
            <div className="lg:col-span-8 space-y-4 relative z-10">
              <p className="text-xs font-mono uppercase tracking-widest text-[#155E56] font-bold">
                Our Founding Philosophy
              </p>
              <blockquote className="text-xl sm:text-2xl font-semibold text-[#08332E] leading-snug">
                &ldquo;At Maryam Helping Hand Foundation, we believe true charity
                is not temporary relief alone—it is equipping every child with
                education, every woman with a livelihood, and every family with
                dignity.&rdquo;
              </blockquote>
              <div className="pt-1">
                <p className="font-bold text-sm text-[#08332E]">
                  Mohammad Shuaib &amp; Arshad
                </p>
                <p className="text-xs text-[#1E4D45]">
                  Board of Directors · Maryam Helping Hand Foundation
                </p>
              </div>
            </div>
            <div className="lg:col-span-4 flex justify-center lg:justify-end relative z-10">
              <div className="bg-white/90 rounded-2xl p-5 border border-[#BEE5D3] shadow-xs text-center space-y-2 max-w-[240px]">
                <Image
                  src="/images/logo-green-yellow.png"
                  alt="Maryam Helping Hand Foundation"
                  width={160}
                  height={60}
                  className="mx-auto object-contain"
                />
                <p className="text-[11px] font-mono text-[#155E56] font-semibold">
                  Section 8 · 12A · 80G · CSR-1
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#081F44] hover:underline"
                >
                  Meet Leadership <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Moving Statutory & Footprint Marquee Strip */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
          <div className="overflow-hidden rounded-full bg-white border border-[#EAE2D3] py-2 px-4">
            <div className="animate-marquee gap-8 text-xs font-mono text-[#081F44]">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((txt, i) => (
                <span key={i} className="inline-flex items-center gap-2 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#155E56]" />
                  <span>{txt}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 3. White Rounded-3xl Card: Impact & Featured Programs */}
        <Reveal className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="bg-white rounded-3xl border border-[#EAE2D3] p-6 sm:p-10 shadow-xs space-y-10">
            {/* Animated Impact Counter Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pb-8 border-b border-[#F1ECE1]">
              <div>
                <p className="text-3xl sm:text-4xl font-bold text-[#081F44]">
                  <AnimatedCounter target={2290} suffix="+" />
                </p>
                <p className="text-xs sm:text-sm text-[#475569] mt-1">
                  Lives Reached Across Field Centres
                </p>
              </div>
              <div>
                <p className="text-3xl sm:text-4xl font-bold text-[#155E56]">
                  <AnimatedCounter target={3} suffix=" States" />
                </p>
                <p className="text-xs sm:text-sm text-[#475569] mt-1">
                  Delhi · Ghaziabad · Bharatpur
                </p>
              </div>
              <div>
                <p className="text-3xl sm:text-4xl font-bold text-[#081F44]">
                  <AnimatedCounter target={84} suffix="%" />
                </p>
                <p className="text-xs sm:text-sm text-[#475569] mt-1">
                  Direct Program Utilization
                </p>
              </div>
              <div>
                <p className="text-3xl sm:text-4xl font-bold text-[#D97706]">
                  80G & CSR-1
                </p>
                <p className="text-xs sm:text-sm text-[#475569] mt-1">
                  MCA Reg: {FOUNDATION_INFO.csrNumber}
                </p>
              </div>
            </div>

            {/* Featured Programs */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-mono uppercase tracking-widest text-[#155E56] font-bold">
                    Our Work in Action
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#081F44] mt-1">
                    Active Grassroots Programs
                  </h2>
                </div>
                <Link
                  href="/programs"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#081F44] hover:text-[#155E56]"
                >
                  <span>View All Programs</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {programs.map((program) => {
                  const pct = Math.min(
                    100,
                    Math.round(
                      ((program.raisedAmount || 0) / (program.targetAmount || 1)) * 100
                    )
                  );
                  return (
                    <article
                      key={String(program._id)}
                      className="group rounded-2xl border border-[#EAE2D3] overflow-hidden bg-[#FBF7EF]/40 flex flex-col hover:border-[#081F44]/40 hover:-translate-y-1 hover:shadow-md transition-all duration-300"
                    >
                      <div className="relative h-52 w-full bg-slate-100 overflow-hidden">
                        <Image
                          src={program.coverImage}
                          alt={program.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-3 left-3 bg-[#081F44]/90 text-white text-xs font-semibold px-3 py-1 rounded-full">
                          {program.category}
                        </span>
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4 bg-white">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-xs text-[#475569]">
                            <MapPin className="w-3.5 h-3.5 text-[#155E56]" />
                            <span>{program.location}</span>
                            <span>·</span>
                            <span>{program.beneficiariesCount}+ beneficiaries</span>
                          </div>
                          <h3 className="text-lg font-bold text-[#081F44]">
                            <Link
                              href={`/programs/${program.slug}`}
                              className="hover:text-[#155E56]"
                            >
                              {program.title}
                            </Link>
                          </h3>
                          <p className="text-xs sm:text-sm text-[#475569] line-clamp-2">
                            {program.summary}
                          </p>
                        </div>

                        <div className="space-y-3 pt-2 border-t border-[#F1ECE1]">
                          <div>
                            <div className="flex justify-between text-xs font-semibold mb-1">
                              <span className="text-[#081F44]">
                                ₹{(program.raisedAmount || 0).toLocaleString("en-IN")}{" "}
                                raised
                              </span>
                              <span className="text-[#475569]">
                                {pct}% of ₹
                                {(program.targetAmount || 0).toLocaleString("en-IN")}
                              </span>
                            </div>
                            <div className="w-full h-2 bg-[#F1ECE1] rounded-full overflow-hidden">
                              <div
                                className="h-full bg-[#155E56] rounded-full transition-all duration-1000"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <Link
                              href={`/programs/${program.slug}`}
                              className="text-xs font-semibold text-[#081F44] hover:underline"
                            >
                              Read Story →
                            </Link>
                            <Link
                              href={`/donate?program=${encodeURIComponent(program.slug)}`}
                              className="inline-flex items-center gap-1.5 bg-[#081F44] hover:bg-[#0F2F63] text-white text-xs font-semibold px-4 py-2 rounded-full transition-colors"
                            >
                              Donate (80G)
                            </Link>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* 4. Two-Column Pastel Highlight Cards with Floating Graphic Accents */}
        <Reveal delay={100} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Pastel Amber Card */}
            <div className="relative overflow-hidden bg-[#FDE8B4] rounded-3xl p-7 sm:p-9 border border-[#F5D88E] flex flex-col justify-between space-y-6 hover:-translate-y-1 transition-transform duration-300">
              <div className="pointer-events-none absolute -right-8 -top-8 w-36 h-36 rounded-full bg-[#E5A913]/25 animate-float-slow" />
              <div className="relative z-10 space-y-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider font-bold text-[#7C4A03]">
                  <ShieldCheck className="w-4 h-4" />
                  80G Tax-Exempt Giving
                </span>
                <h3 className="text-2xl font-bold text-[#2D1B00]">
                  Instant 80G Tax Receipt via Cashfree
                </h3>
                <p className="text-sm text-[#5C3D0A] leading-relaxed">
                  Every contribution is eligible for 50% tax deduction under
                  Section 80G(5) (URN: {FOUNDATION_INFO.reg80G.urn}) with an
                  instant printable & emailed receipt.
                </p>
              </div>
              <div className="relative z-10">
                <Link
                  href="/donate"
                  className="inline-flex items-center gap-2 bg-[#081F44] hover:bg-[#0F2F63] text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-full transition-colors"
                >
                  <HeartHandshake className="w-4 h-4 text-[#E5A913]" />
                  <span>Donate Now</span>
                </Link>
              </div>
            </div>

            {/* Right Pastel Mint-Green Card */}
            <div className="relative overflow-hidden bg-[#D9F0D3] rounded-3xl p-7 sm:p-9 border border-[#BFE2B6] flex flex-col justify-between space-y-6 hover:-translate-y-1 transition-transform duration-300">
              <div className="pointer-events-none absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-[#155E56]/15 animate-float-reverse" />
              <div className="relative z-10 space-y-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider font-bold text-[#14532D]">
                  <Building2 className="w-4 h-4" />
                  CSR-1 Approved ({FOUNDATION_INFO.csrNumber})
                </span>
                <h3 className="text-2xl font-bold text-[#0F291A]">
                  Corporate CSR & Annual Audit Portal
                </h3>
                <p className="text-sm text-[#1E462F] leading-relaxed">
                  84% of funds go directly to education, skill hubs, and ration
                  relief. Explore our 12A, 80G, CSR-1, and NITI Aayog Darpan
                  records openly.
                </p>
              </div>
              <div className="relative z-10 flex flex-wrap gap-3">
                <Link
                  href="/transparency"
                  className="inline-flex items-center gap-2 bg-[#155E56] hover:bg-[#0F4741] text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-full transition-colors"
                >
                  <span>Transparency Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact?type=csr"
                  className="inline-flex items-center gap-2 bg-white hover:bg-[#F4F7FA] text-[#0F291A] text-xs sm:text-sm font-semibold px-5 py-3 rounded-full transition-colors"
                >
                  <span>CSR Desk</span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 5. White Rounded-3xl Card: Stories from the Ground */}
        <Reveal delay={150} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="bg-white rounded-3xl border border-[#EAE2D3] p-6 sm:p-10 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-[#155E56] font-bold">
                  Cloudinary Field Archive
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#081F44] mt-1">
                  Field Photos & Documentary Videos
                </h2>
              </div>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#081F44] hover:text-[#155E56]"
              >
                <span>Open Full Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {media.map((item) => (
                <Link
                  key={String(item._id)}
                  href="/gallery"
                  className="group rounded-2xl border border-[#EAE2D3] overflow-hidden bg-[#FBF7EF]/50 hover:border-[#155E56] hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="relative h-44 w-full bg-[#081F44] overflow-hidden">
                    {item.mediaType === "video" ? (
                      <div className="w-full h-full flex flex-col items-center justify-center text-white">
                        <PlayCircle className="w-11 h-11 text-[#E5A913] group-hover:scale-110 transition-transform" />
                        <span className="text-xs mt-1.5 font-mono">Field Video</span>
                      </div>
                    ) : (
                      <Image
                        src={item.cloudinaryUrl}
                        alt={item.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                    <span className="absolute bottom-2 left-2 bg-[#081F44]/85 text-white text-[10px] px-2.5 py-0.5 rounded-full">
                      {item.category}
                    </span>
                  </div>
                  <div className="p-3.5 bg-white">
                    <h3 className="text-sm font-bold text-[#081F44] line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#475569] mt-1 line-clamp-2">
                      {item.caption || item.location}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Reveal>

        {/* 6. Soft Mint-Teal Rounded-3xl Card: Sign up for our latest updates */}
        <Reveal delay={200}>
          <NewsletterCard />
        </Reveal>
      </main>

      <Footer />
    </div>
  );
}
