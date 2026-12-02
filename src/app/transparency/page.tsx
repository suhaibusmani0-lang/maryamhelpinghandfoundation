import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { FOUNDATION_INFO } from "@/lib/foundation";
import { ensureSeeded, DEFAULT_TRANSPARENCY_DOCS } from "@/lib/seed";
import { connectDB } from "@/lib/mongodb";
import { TransparencyDoc } from "@/models/TransparencyDoc";
import { FileText, Download, ShieldCheck, ExternalLink } from "lucide-react";

export const dynamic = "force-dynamic";

async function getDocs() {
  try {
    const dbOk = await ensureSeeded();
    if (!dbOk) {
      return DEFAULT_TRANSPARENCY_DOCS.map((d, i) => ({ ...d, _id: `doc-${i}` }));
    }
    await connectDB();
    return await TransparencyDoc.find({}).sort({ createdAt: -1 }).lean();
  } catch (err) {
    console.warn("[TransparencyPage] Falling back to default seed data:", (err as Error).message);
    return DEFAULT_TRANSPARENCY_DOCS.map((d, i) => ({ ...d, _id: `doc-${i}` }));
  }
}

export default async function TransparencyPage() {
  const docs = await getDocs();

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF7EF]">
      <Navbar />

      <main className="flex-1 py-8 space-y-8">
        <Reveal className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden bg-[#D9F0D3] rounded-3xl p-8 sm:p-12 border border-[#BFE2B6] space-y-4">
            <div className="pointer-events-none absolute -right-10 -top-10 w-44 h-44 rounded-full bg-[#155E56]/10 animate-float-slow" />
            <p className="text-xs font-mono uppercase tracking-widest text-[#14532D] font-bold">
              Public Accountability
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold text-[#0F291A]">
              Financials, Compliance &amp; Audit Reports
            </h1>
            <p className="text-sm sm:text-base text-[#1E462F] max-w-2xl">
              We publish our statutory approvals, tax exemption certificates,
              and annual utilization breakdowns openly for donors and CSR partners.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-[#FDE8B4] rounded-3xl border border-[#F5D88E] p-7 space-y-4">
                <h2 className="text-2xl font-bold text-[#2D1B00]">
                  How Funds Are Utilized
                </h2>
                <p className="text-sm text-[#5C3D0A] leading-relaxed">
                  As mandated by our Section 8 Memorandum of Association, 100% of
                  surplus and donations are applied solely toward charitable
                  objectives—zero dividends are ever paid to members.
                </p>
                <div className="bg-white/90 rounded-2xl p-5 space-y-4">
                  {FOUNDATION_INFO.fundUtilization.map((item) => (
                    <div key={item.label} className="space-y-1.5">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-[#081F44]">{item.label}</span>
                        <span className="font-mono font-bold text-[#155E56]">
                          {item.percentage}%
                        </span>
                      </div>
                      <div className="w-full h-2.5 bg-[#F1ECE1] rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${item.percentage}%`,
                            backgroundColor: item.color,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white rounded-3xl border border-[#EAE2D3] p-6 sm:p-8 shadow-xs space-y-4">
              <h2 className="text-2xl font-bold text-[#081F44]">
                Statutory Certificates &amp; Audit Documents
              </h2>
              <div className="space-y-4">
                {docs.map((doc) => {
                  const isExternalUrl =
                    doc.fileUrl.startsWith("http://") ||
                    doc.fileUrl.startsWith("https://");
                  return (
                    <div
                      key={String(doc._id)}
                      className="bg-[#FBF7EF]/60 rounded-2xl border border-[#EAE2D3] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#155E56] transition-colors"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1 text-xs font-semibold bg-[#D4F0E3] text-[#08332E] px-2.5 py-0.5 rounded-full">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            {doc.docType}
                          </span>
                          <span className="text-xs font-mono text-[#475569]">
                            {doc.financialYear}
                          </span>
                        </div>
                        <h3 className="font-bold text-base text-[#081F44]">
                          {doc.title}
                        </h3>
                        <p className="text-xs text-[#475569] leading-relaxed">
                          {doc.description}
                        </p>
                        {doc.registrationNumber && (
                          <p className="text-xs font-mono text-[#081F44]">
                            Ref: {doc.registrationNumber} · Dated {doc.publishedDate}
                          </p>
                        )}
                      </div>

                      <div className="shrink-0">
                        {isExternalUrl ? (
                          <a
                            href={doc.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-[#081F44] hover:bg-[#0F2F63] text-white text-xs font-semibold px-4 py-2.5 rounded-full transition-colors"
                          >
                            <Download className="w-4 h-4" />
                            <span>Download PDF</span>
                          </a>
                        ) : (
                          <Link
                            href="/about"
                            className="inline-flex items-center gap-2 bg-white border border-[#EAE2D3] hover:bg-[#FBF7EF] text-[#081F44] text-xs font-semibold px-4 py-2.5 rounded-full transition-colors"
                          >
                            <FileText className="w-4 h-4 text-[#155E56]" />
                            <span>Verified Record</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Link>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </main>

      <Footer />
    </div>
  );
}
