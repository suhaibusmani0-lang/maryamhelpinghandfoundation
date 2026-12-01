import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FOUNDATION_INFO } from "@/lib/foundation";
import {
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    svg: (
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    ),
  },
  {
    name: "X",
    href: "https://x.com",
    svg: (
      <path d="M4 4l11.733 16h4.267l-11.733 -16zM4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
    ),
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    svg: (
      <>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    svg: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
    svg: (
      <>
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <polygon points="10 15 15 12 10 9 10 15" />
      </>
    ),
  },
];

export function Footer() {
  return (
    <footer className="bg-[#F3ECE0] text-[#0F172A] border-t border-[#E4DAC7] mt-auto no-print">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1: About Us */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#081F44]">
              About Us
            </h3>
            <ul className="space-y-2.5 text-sm text-[#475569]">
              <li>
                <Link href="/about" className="hover:text-[#081F44] transition-colors">
                  Board of Directors
                </Link>
              </li>
              <li>
                <Link href="/transparency" className="hover:text-[#081F44] transition-colors">
                  Annual Reports
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#081F44] transition-colors">
                  Field Media
                </Link>
              </li>
              <li>
                <Link href="/donate" className="hover:text-[#081F44] transition-colors">
                  Donate (80G)
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#081F44] transition-colors">
                  Contact &amp; CSR
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: What We Do */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#081F44]">
              What We Do
            </h3>
            <ul className="space-y-2.5 text-sm text-[#475569]">
              <li>
                <Link
                  href="/programs?category=Education+%26+Literacy"
                  className="hover:text-[#081F44] transition-colors"
                >
                  Education &amp; Literacy
                </Link>
              </li>
              <li>
                <Link
                  href="/programs?category=Medical+Aid"
                  className="hover:text-[#081F44] transition-colors"
                >
                  Health &amp; Family Welfare
                </Link>
              </li>
              <li>
                <Link
                  href="/programs?category=Ration+%26+Relief"
                  className="hover:text-[#081F44] transition-colors"
                >
                  Ration &amp; Disaster Relief
                </Link>
              </li>
              <li>
                <Link
                  href="/programs?category=Vocational+Training"
                  className="hover:text-[#081F44] transition-colors"
                >
                  Vocational Training
                </Link>
              </li>
              <li>
                <Link
                  href="/programs?category=Women+Empowerment"
                  className="hover:text-[#081F44] transition-colors"
                >
                  Women Empowerment
                </Link>
              </li>
              <li>
                <Link
                  href="/programs?category=Youth+%26+Sports"
                  className="hover:text-[#081F44] transition-colors"
                >
                  Youth Affairs &amp; Sports
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal & Compliance Credentials */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#081F44] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#155E56]" />
              Legal &amp; Compliance
            </h3>
            <div className="bg-white/80 border border-[#E4DAC7] rounded-2xl p-4 space-y-2 text-[11px] font-mono">
              <div className="flex justify-between gap-2">
                <span className="text-[#64748B]">CIN:</span>
                <span className="text-[#081F44] font-semibold">{FOUNDATION_INFO.cin}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#64748B]">Sec 8 Lic:</span>
                <span className="text-[#081F44] font-semibold">{FOUNDATION_INFO.section8Licence}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#64748B]">Darpan ID:</span>
                <span className="text-[#081F44] font-semibold">{FOUNDATION_INFO.darpanId}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#64748B]">12A URN:</span>
                <span className="text-[#081F44] font-semibold">{FOUNDATION_INFO.reg12A.urn}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#64748B]">80G URN:</span>
                <span className="text-[#081F44] font-semibold">{FOUNDATION_INFO.reg80G.urn}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#64748B]">CSR-1:</span>
                <span className="text-[#081F44] font-semibold">{FOUNDATION_INFO.csrNumber}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#64748B]">PAN / TAN:</span>
                <span className="text-[#081F44] font-semibold">
                  {FOUNDATION_INFO.pan} / {FOUNDATION_INFO.tan}
                </span>
              </div>
            </div>
          </div>

          {/* Column 4: Logo, Registered Address & Social Icons (Reliance Foundation 00:14 Style) */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center justify-start bg-white rounded-xl px-3.5 py-1.5 border border-[#E4DAC7] w-48 h-14 overflow-hidden shadow-2xs"
            >
              <Image
                src="/images/logo-green-yellow.png"
                alt={FOUNDATION_INFO.name}
                width={175}
                height={175}
                className="object-contain scale-125 -mt-1"
              />
            </Link>

            <div className="space-y-2 text-xs text-[#475569] leading-relaxed">
              <p className="font-bold text-[#081F44]">{FOUNDATION_INFO.name}</p>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#155E56] shrink-0 mt-0.5" />
                <span>{FOUNDATION_INFO.address.full}</span>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={`tel:${FOUNDATION_INFO.contact.phone}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#081F44] font-medium"
                >
                  <Phone className="w-3.5 h-3.5 text-[#155E56]" />
                  <span>{FOUNDATION_INFO.contact.phone}</span>
                </a>
                <a
                  href={`mailto:${FOUNDATION_INFO.contact.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#081F44] font-medium"
                >
                  <Mail className="w-3.5 h-3.5 text-[#155E56]" />
                  <span>{FOUNDATION_INFO.contact.email}</span>
                </a>
              </div>
            </div>

            {/* Social Media Icons */}
            <div className="flex items-center gap-2.5 pt-2">
              {SOCIAL_LINKS.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={soc.name}
                  title={soc.name}
                  className="w-9 h-9 rounded-full bg-[#081F44] hover:bg-[#155E56] text-white flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-xs"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4"
                  >
                    {soc.svg}
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & 80G Notice */}
        <div className="border-t border-[#DFD4C0] mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-[#475569]">
          <p>
            © {new Date().getFullYear()} {FOUNDATION_INFO.name}. All rights reserved.
          </p>
          <p>
            Donations eligible for tax exemption under Section 80G(5) of the Income
            Tax Act, 1961.
          </p>
        </div>

        {/* Very Last Line: Developed by Zarnetic */}
        <div className="mt-4 pt-3 border-t border-[#E6DEC8] text-center text-xs text-[#64748B]">
          Developed by{" "}
          <a
            href="https://www.zarnetic.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 font-bold text-[#081F44] hover:text-[#155E56] transition-colors underline underline-offset-4"
          >
            <span>Zarnetic</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
