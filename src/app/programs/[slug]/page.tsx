import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ensureSeeded, DEFAULT_PROGRAMS } from "@/lib/seed";
import { connectDB } from "@/lib/mongodb";
import { Program } from "@/models/Program";
import { ArrowLeft, HeartHandshake, MapPin, ShieldCheck, Users } from "lucide-react";

export const dynamic = "force-dynamic";

async function getProgramBySlug(slug: string) {
  try {
    const dbOk = await ensureSeeded();
    if (!dbOk) {
      return DEFAULT_PROGRAMS.find((p) => p.slug === slug) || null;
    }
    await connectDB();
    return await Program.findOne({ slug }).lean();
  } catch (err) {
    console.warn("[ProgramDetailPage] Falling back to default seed data:", (err as Error).message);
    return DEFAULT_PROGRAMS.find((p) => p.slug === slug) || null;
  }
}

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = await getProgramBySlug(slug);
  if (!program) notFound();

  const pct = Math.min(
    100,
    Math.round(((program.raisedAmount || 0) / (program.targetAmount || 1)) * 100)
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 py-12 bg-[#FAF9F5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#155E56] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to all programs</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <span className="inline-block bg-[#155E56]/10 text-[#155E56] text-xs font-semibold px-3 py-1 rounded-md">
                  {program.category}
                </span>
                <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0F1E25]">
                  {program.title}
                </h1>
                <div className="flex flex-wrap items-center gap-4 text-sm text-[#4A5960]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#155E56]" />
                    {program.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-[#155E56]" />
                    {program.beneficiariesCount}+ Beneficiaries Reached
                  </span>
                </div>
              </div>

              <div className="relative h-80 sm:h-96 w-full rounded-xl overflow-hidden border border-[#E5E0D5]">
                <Image
                  src={program.coverImage}
                  alt={program.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              <div className="bg-white rounded-xl border border-[#E5E0D5] p-6 sm:p-8 space-y-4">
                <h2 className="font-editorial text-2xl font-semibold text-[#0F1E25]">
                  About This Initiative
                </h2>
                <p className="text-base text-[#4A5960] leading-relaxed whitespace-pre-line">
                  {program.description}
                </p>
              </div>

              {/* Field Photos & Videos */}
              {program.galleryMedia && program.galleryMedia.length > 0 && (
                <div className="space-y-4">
                  <h2 className="font-editorial text-2xl font-semibold text-[#0F1E25]">
                    Field Photos & Documentation
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {program.galleryMedia.map((m, idx) => (
                      <div
                        key={idx}
                        className="bg-white rounded-xl border border-[#E5E0D5] overflow-hidden"
                      >
                        {m.type === "video" ? (
                          <video
                            src={m.url}
                            controls
                            className="w-full h-52 object-cover bg-black"
                          />
                        ) : (
                          <div className="relative h-52 w-full">
                            <Image
                              src={m.url}
                              alt={m.caption || program.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                        )}
                        {m.caption && (
                          <p className="p-3 text-xs text-[#4A5960]">{m.caption}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Sticky Donation Card */}
            <aside className="lg:col-span-5 bg-white rounded-xl border border-[#E5E0D5] p-6 sm:p-8 space-y-6 lg:sticky lg:top-28">
              <div className="space-y-2">
                <p className="text-xs font-mono uppercase tracking-wider text-[#155E56] font-semibold">
                  Support This Program
                </p>
                <div className="flex items-baseline justify-between">
                  <span className="font-editorial text-3xl font-bold text-[#0F1E25]">
                    ₹{(program.raisedAmount || 0).toLocaleString("en-IN")}
                  </span>
                  <span className="text-sm text-[#4A5960]">
                    of ₹{(program.targetAmount || 0).toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="w-full h-2.5 bg-[#F2EFE6] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#155E56] rounded-full"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className="text-xs text-[#4A5960]">{pct}% of annual goal funded</p>
              </div>

              <div className="bg-[#F2EFE6] rounded-lg p-4 space-y-2 text-xs text-[#0F1E25]">
                <div className="flex items-center gap-2 font-semibold text-[#155E56]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>80G Tax Exemption Eligible</span>
                </div>
                <p className="text-[#4A5960]">
                  Receive an instant official 80G tax-exemption receipt with our
                  Form 10AC URN (AAQCM3113PF20241) via Cashfree Checkout.
                </p>
              </div>

              <Link
                href={`/donate?program=${encodeURIComponent(program.slug)}`}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#155E56] hover:bg-[#0F4741] text-white font-semibold py-3.5 px-6 rounded-md transition-colors"
              >
                <HeartHandshake className="w-5 h-5 text-[#E5A913]" />
                <span>Donate to This Initiative</span>
              </Link>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
