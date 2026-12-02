import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { ensureSeeded, DEFAULT_PROGRAMS } from "@/lib/seed";
import { connectDB } from "@/lib/mongodb";
import { Program } from "@/models/Program";
import { MapPin, Users, HeartHandshake } from "lucide-react";

export const dynamic = "force-dynamic";

async function getPrograms() {
  try {
    const dbOk = await ensureSeeded();
    if (!dbOk) {
      return DEFAULT_PROGRAMS.map((p, i) => ({ ...p, _id: `seed-${i}` }));
    }
    await connectDB();
    return await Program.find({}).sort({ featured: -1, createdAt: -1 }).lean();
  } catch (err) {
    console.warn("[ProgramsPage] Falling back to default seed data:", (err as Error).message);
    return DEFAULT_PROGRAMS.map((p, i) => ({ ...p, _id: `seed-${i}` }));
  }
}

export default async function ProgramsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const allPrograms = await getPrograms();
  const categories = [
    "All",
    "Education & Literacy",
    "Vocational Training",
    "Ration & Relief",
    "Medical Aid",
    "Women Empowerment",
    "Youth & Sports",
  ];

  const activeCategory = category || "All";
  const programs =
    activeCategory === "All"
      ? allPrograms
      : allPrograms.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF7EF]">
      <Navbar />

      <main className="flex-1 py-8 space-y-8">
        <Reveal className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden bg-[#FDE8B4] rounded-3xl p-8 sm:p-12 border border-[#F5D88E] space-y-5">
            <div className="pointer-events-none absolute -right-10 -top-10 w-44 h-44 rounded-full bg-[#E5A913]/25 animate-float-slow" />
            <p className="text-xs font-mono uppercase tracking-widest text-[#7C4A03] font-bold">
              Grassroots Initiatives
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold text-[#2D1B00]">
              Our Programs &amp; Field Work
            </h1>
            <p className="text-sm sm:text-base text-[#5C3D0A] max-w-2xl">
              Every initiative is designed with local community leaders in Delhi,
              Ghaziabad, and Bharatpur to deliver measurable impact.
            </p>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 pt-2 relative z-10">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <Link
                    key={cat}
                    href={cat === "All" ? "/programs" : `/programs?category=${encodeURIComponent(cat)}`}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                      isActive
                        ? "bg-[#081F44] text-white shadow-xs"
                        : "bg-white/90 text-[#081F44] hover:bg-white"
                    }`}
                  >
                    {cat}
                  </Link>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
          {programs.length === 0 ? (
            <div className="bg-white border border-[#EAE2D3] rounded-3xl p-12 text-center space-y-3">
              <p className="text-xl font-bold text-[#081F44]">
                No programs found in &ldquo;{activeCategory}&rdquo; yet.
              </p>
              <Link
                href="/programs"
                className="inline-block text-sm font-semibold text-[#155E56] hover:underline"
              >
                View all active programs
              </Link>
            </div>
          ) : (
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
                    className="group bg-white rounded-3xl border border-[#EAE2D3] overflow-hidden flex flex-col shadow-xs hover:-translate-y-1 hover:shadow-md transition-all duration-300"
                  >
                    <div className="relative h-60 w-full bg-slate-100 overflow-hidden">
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

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                      <div className="space-y-2.5">
                        <div className="flex items-center gap-2 text-xs text-[#475569]">
                          <MapPin className="w-3.5 h-3.5 text-[#155E56]" />
                          <span>{program.location}</span>
                          <span>·</span>
                          <Users className="w-3.5 h-3.5 text-[#155E56]" />
                          <span>{program.beneficiariesCount}+ beneficiaries</span>
                        </div>
                        <h2 className="text-xl font-bold text-[#081F44]">
                          <Link
                            href={`/programs/${program.slug}`}
                            className="hover:text-[#155E56]"
                          >
                            {program.title}
                          </Link>
                        </h2>
                        <p className="text-sm text-[#475569] leading-relaxed">
                          {program.summary}
                        </p>
                      </div>

                      <div className="space-y-3 pt-3 border-t border-[#F1ECE1]">
                        <div>
                          <div className="flex justify-between text-xs font-semibold mb-1.5">
                            <span className="text-[#081F44]">
                              ₹{(program.raisedAmount || 0).toLocaleString("en-IN")}{" "}
                              raised
                            </span>
                            <span className="text-[#475569]">
                              Goal: ₹{(program.targetAmount || 0).toLocaleString("en-IN")}{" "}
                              ({pct}%)
                            </span>
                          </div>
                          <div className="w-full h-2 bg-[#F1ECE1] rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#155E56] rounded-full"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-3 pt-1">
                          <Link
                            href={`/programs/${program.slug}`}
                            className="text-sm font-semibold text-[#081F44] hover:text-[#155E56]"
                          >
                            View Photos &amp; Details →
                          </Link>
                          <Link
                            href={`/donate?program=${encodeURIComponent(program.slug)}`}
                            className="inline-flex items-center gap-1.5 bg-[#081F44] hover:bg-[#0F2F63] text-white text-xs font-semibold px-4 py-2.5 rounded-full transition-colors"
                          >
                            <HeartHandshake className="w-3.5 h-3.5 text-[#E5A913]" />
                            Donate (80G)
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </Reveal>
      </main>

      <Footer />
    </div>
  );
}
