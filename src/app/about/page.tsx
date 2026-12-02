import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { FOUNDATION_INFO } from "@/lib/foundation";
import {
  MapPin,
  UserCheck,
  Mail,
  Phone,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FBF7EF]">
      <Navbar />

      <main className="flex-1 py-8 space-y-8">
        {/* Rounded Mint-Green Header Banner */}
        <Reveal className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden bg-[#D4F0E3] rounded-3xl p-8 sm:p-12 border border-[#BEE5D3] space-y-4">
            <div className="pointer-events-none absolute -right-10 -top-10 w-44 h-44 rounded-full bg-[#155E56]/10 animate-float-slow" />
            <p className="text-xs font-mono uppercase tracking-widest text-[#155E56] font-bold">
              Governance &amp; Leadership
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold text-[#08332E] max-w-3xl leading-tight">
              Built on Institutional Credibility and Grassroots Trust.
            </h1>
            <p className="text-sm sm:text-base text-[#1E4D45] max-w-2xl leading-relaxed">
              Incorporated on {FOUNDATION_INFO.incorporationDate} under Section 8
              of the Companies Act, 2013, {FOUNDATION_INFO.name} operates as a
              non-profit dedicated to education, women&apos;s empowerment, and
              community welfare.
            </p>
          </div>
        </Reveal>

        {/* Board of Directors */}
        <Reveal delay={80} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-[#EAE2D3] p-6 sm:p-10 shadow-xs space-y-8">
            <div className="space-y-2">
              <p className="text-xs font-mono uppercase tracking-widest text-[#155E56] font-bold">
                Board of Directors
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#081F44]">
                Leadership &amp; Stewardship
              </h2>
              <p className="text-sm text-[#475569] max-w-2xl">
                Our Board provides direct oversight of field operations, financial
                compliance, and statutory governance.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {FOUNDATION_INFO.directors.map((director) => (
                <div
                  key={director.name}
                  className="bg-[#FBF7EF]/60 rounded-2xl border border-[#EAE2D3] p-6 sm:p-7 space-y-4 hover:-translate-y-1 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-[#155E56]/25 bg-white shadow-xs shrink-0">
                        <Image
                          src={director.photo}
                          alt={director.name}
                          width={80}
                          height={80}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-[#081F44]">
                          {director.name}
                        </h3>
                        <p className="text-sm font-semibold text-[#155E56]">
                          {director.designation}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-mono bg-[#D4F0E3] text-[#08332E] px-2.5 py-1 rounded-full font-semibold">
                      <UserCheck className="w-3.5 h-3.5" />
                      Active
                    </span>
                  </div>

                  <p className="text-sm text-[#475569] leading-relaxed">
                    {director.bio}
                  </p>

                  <div className="pt-4 border-t border-[#EAE2D3] flex flex-wrap gap-4 text-xs text-[#475569]">
                    <span className="font-mono">
                      Director Since: <strong className="text-[#081F44]">{director.since}</strong>
                    </span>
                    <a
                      href={`mailto:${director.email}`}
                      className="inline-flex items-center gap-1 text-[#155E56] hover:underline font-medium"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      {director.email}
                    </a>
                    <a
                      href={`tel:${director.phone}`}
                      className="inline-flex items-center gap-1 text-[#155E56] hover:underline font-medium"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      {director.phone}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Working Areas & Focus Sectors (Pastel Dual Cards) */}
        <Reveal delay={120} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#FDE8B4] rounded-3xl border border-[#F5D88E] p-7 sm:p-9 space-y-5">
              <h2 className="text-2xl font-bold text-[#2D1B00]">
                Operational Footprint
              </h2>
              <p className="text-sm text-[#5C3D0A] leading-relaxed">
                Registered with NITI Aayog NGO Darpan across three states, our
                grassroots teams operate directly in high-need clusters:
              </p>
              <div className="space-y-3">
                {FOUNDATION_INFO.workingAreas.map((area) => (
                  <div
                    key={area.state}
                    className="bg-white/90 rounded-2xl p-4 flex items-start gap-3 shadow-xs"
                  >
                    <MapPin className="w-5 h-5 text-[#155E56] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-sm text-[#081F44]">
                        {area.state}
                      </p>
                      <p className="text-xs text-[#475569] mt-0.5">
                        {area.districts}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-[#EAE2D3] p-7 sm:p-9 space-y-5 shadow-xs">
              <h2 className="text-2xl font-bold text-[#081F44]">
                Mandated Sectors of Work
              </h2>
              <div className="space-y-5">
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#155E56] font-bold mb-3">
                    Primary Focus Areas
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {FOUNDATION_INFO.primarySectors.map((sector) => (
                      <div
                        key={sector}
                        className="flex items-center gap-2 text-sm text-[#081F44] font-medium"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#155E56] shrink-0" />
                        <span>{sector}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#EAE2D3]">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#475569] font-bold mb-3">
                    Secondary &amp; Allied Areas
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {FOUNDATION_INFO.secondarySectors.map((sector) => (
                      <div
                        key={sector}
                        className="flex items-center gap-2 text-sm text-[#475569]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#E5A913] shrink-0" />
                        <span>{sector}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Statutory Registration Table */}
        <Reveal delay={160} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
          <div className="bg-white rounded-3xl border border-[#EAE2D3] p-6 sm:p-10 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-[#081F44]">
                  Statutory &amp; Tax Registrations
                </h2>
                <p className="text-sm text-[#475569] mt-1">
                  All records are verifiable on MCA, Income Tax India, and NITI Aayog portals.
                </p>
              </div>
              <Link
                href="/transparency"
                className="inline-flex items-center gap-2 bg-[#081F44] text-white text-xs font-semibold px-5 py-2.5 rounded-full hover:bg-[#0F2F63] transition-colors"
              >
                <span>Open Transparency Portal</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="rounded-2xl border border-[#EAE2D3] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#FBF7EF] text-xs font-mono uppercase text-[#081F44]">
                    <tr>
                      <th className="px-5 py-3.5">Registration / Approval</th>
                      <th className="px-5 py-3.5">Unique Number / ID</th>
                      <th className="px-5 py-3.5">Issuing Authority</th>
                      <th className="px-5 py-3.5">Date / Validity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAE2D3]">
                    <tr>
                      <td className="px-5 py-3.5 font-semibold">Certificate of Incorporation</td>
                      <td className="px-5 py-3.5 font-mono">{FOUNDATION_INFO.cin}</td>
                      <td className="px-5 py-3.5">Ministry of Corporate Affairs (CRC)</td>
                      <td className="px-5 py-3.5">{FOUNDATION_INFO.incorporationDate}</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-3.5 font-semibold">Section 8 Licence</td>
                      <td className="px-5 py-3.5 font-mono">{FOUNDATION_INFO.section8Licence}</td>
                      <td className="px-5 py-3.5">Registrar of Companies, Delhi</td>
                      <td className="px-5 py-3.5">Active</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-3.5 font-semibold">Section 12A Registration</td>
                      <td className="px-5 py-3.5 font-mono">{FOUNDATION_INFO.reg12A.urn}</td>
                      <td className="px-5 py-3.5">Income Tax Department (Form 10AC)</td>
                      <td className="px-5 py-3.5">{FOUNDATION_INFO.reg12A.validity}</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-3.5 font-semibold">Section 80G Tax Exemption</td>
                      <td className="px-5 py-3.5 font-mono">{FOUNDATION_INFO.reg80G.urn}</td>
                      <td className="px-5 py-3.5">Income Tax Department (Form 10AC)</td>
                      <td className="px-5 py-3.5">{FOUNDATION_INFO.reg80G.validity}</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-3.5 font-semibold">CSR-1 Registration</td>
                      <td className="px-5 py-3.5 font-mono">{FOUNDATION_INFO.csrNumber}</td>
                      <td className="px-5 py-3.5">Registrar of Companies (ROC Delhi II)</td>
                      <td className="px-5 py-3.5">{FOUNDATION_INFO.csrDate}</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-3.5 font-semibold">NGO Darpan ID</td>
                      <td className="px-5 py-3.5 font-mono">{FOUNDATION_INFO.darpanId}</td>
                      <td className="px-5 py-3.5">NITI Aayog, Govt. of India</td>
                      <td className="px-5 py-3.5">Active ({FOUNDATION_INFO.darpanDate})</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </Reveal>
      </main>

      <Footer />
    </div>
  );
}
