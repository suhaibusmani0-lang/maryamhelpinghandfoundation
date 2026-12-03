import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FOUNDATION_INFO } from "@/lib/foundation";
import { ArrowUpRight } from "lucide-react";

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
    href: "https://x.com/Maryamdelhi?t=BgZyD7DNtFu6XeNEc_W_UQ&s=09",
    svg: (
      <path d="M4 4l11.733 16h4.267l-11.733 -16zM4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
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
    name: "Instagram",
    href: "https://www.instagram.com/maryamhhfoundation.26?dmpr=ZTJmMmw1dTlnOWF2",
    svg: (
      <>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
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
    <footer className="bg-[#FAF9F5] text-[#0E4B45] pt-8 pb-6 px-4 sm:px-6 lg:px-8 mt-auto no-print">
      <div className="max-w-7xl mx-auto">
        {/* Main White Rounded Card (Reliance Foundation style) */}
        <div className="bg-white rounded-3xl border border-[#EDE8DE] shadow-xs px-6 sm:px-10 lg:px-14 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8">
            {/* Column 1: About Us */}
            <div className="lg:col-span-2 space-y-3.5">
              <h3 className="text-sm font-bold text-[#0E4B45]">About Us</h3>
              <ul className="space-y-2.5 text-[13px] text-[#3B6B65]">
                <li>
                  <Link href="/about" className="hover:text-[#0E4B45] hover:underline">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link href="/about#directors" className="hover:text-[#0E4B45] hover:underline">
                    Board of Directors
                  </Link>
                </li>
                <li>
                  <Link href="/transparency" className="hover:text-[#0E4B45] hover:underline">
                    Annual Report
                  </Link>
                </li>
                <li>
                  <Link href="/transparency" className="hover:text-[#0E4B45] hover:underline">
                    80G &amp; 12A Compliance
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#0E4B45] hover:underline font-semibold text-[#0E4B45]">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2: What We Do */}
            <div className="lg:col-span-2 space-y-3.5">
              <h3 className="text-sm font-bold text-[#0E4B45]">What We Do</h3>
              <ul className="space-y-2.5 text-[13px] text-[#3B6B65]">
                <li>
                  <Link
                    href="/programs?category=Education+%26+Literacy"
                    className="hover:text-[#0E4B45] hover:underline"
                  >
                    Education &amp; Literacy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/programs?category=Medical+Aid"
                    className="hover:text-[#0E4B45] hover:underline"
                  >
                    Health &amp; Medical Aid
                  </Link>
                </li>
                <li>
                  <Link
                    href="/programs?category=Ration+%26+Relief"
                    className="hover:text-[#0E4B45] hover:underline"
                  >
                    Ration &amp; Relief
                  </Link>
                </li>
                <li>
                  <Link
                    href="/programs?category=Vocational+Training"
                    className="hover:text-[#0E4B45] hover:underline"
                  >
                    Vocational Training
                  </Link>
                </li>
                <li>
                  <Link
                    href="/programs?category=Women+Empowerment"
                    className="hover:text-[#0E4B45] hover:underline"
                  >
                    Women Empowerment
                  </Link>
                </li>
                <li>
                  <Link
                    href="/programs?category=Youth+%26+Sports"
                    className="hover:text-[#0E4B45] hover:underline"
                  >
                    Youth &amp; Sports
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Media & Impact */}
            <div className="lg:col-span-2 space-y-3.5">
              <h3 className="text-sm font-bold text-[#0E4B45]">Media</h3>
              <ul className="space-y-2.5 text-[13px] text-[#3B6B65]">
                <li>
                  <Link href="/gallery" className="hover:text-[#0E4B45] hover:underline">
                    Field Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/programs" className="hover:text-[#0E4B45] hover:underline">
                    Active Programs
                  </Link>
                </li>
                <li>
                  <Link href="/donate" className="hover:text-[#0E4B45] hover:underline">
                    Donate (80G)
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#0E4B45] hover:underline">
                    CSR Partnership
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Quick Links & Statutory */}
            <div className="lg:col-span-3 space-y-3.5">
              <h3 className="text-sm font-bold text-[#0E4B45]">Quick Links</h3>
              <ul className="space-y-2 text-[13px] text-[#3B6B65]">
                <li>
                  <Link href="/transparency" className="hover:text-[#0E4B45] hover:underline">
                    Statutory &amp; Audit Documents
                  </Link>
                </li>
                <li>CIN: {FOUNDATION_INFO.cin}</li>
                <li>Section 8 Licence: {FOUNDATION_INFO.section8Licence}</li>
                <li>Darpan ID: {FOUNDATION_INFO.darpanId}</li>
                <li>12A URN: {FOUNDATION_INFO.reg12A.urn}</li>
                <li>80G URN: {FOUNDATION_INFO.reg80G.urn}</li>
                <li>CSR-1: {FOUNDATION_INFO.csrNumber}</li>
              </ul>
            </div>

            {/* Column 5: Logo, Contact Address & Social Icons */}
            <div className="lg:col-span-3 space-y-4">
              <Link
                href="/"
                className="inline-flex items-center justify-center w-56 h-16 overflow-hidden"
              >
                <Image
                  src="/images/logo-green-yellow.png"
                  alt={FOUNDATION_INFO.name}
                  width={240}
                  height={240}
                  className="w-48 h-auto object-contain scale-115 origin-center"
                />
              </Link>

              <div className="space-y-1.5 text-[13px] text-[#3B6B65] leading-relaxed">
                <p className="font-bold text-[#0E4B45]">Contact Address</p>
                <p>
                  <strong className="text-[#0E4B45]">Maryam Helping Hand Foundation:</strong>{" "}
                  {FOUNDATION_INFO.address.full}
                </p>
                <p>
                  <a
                    href={`mailto:${FOUNDATION_INFO.contact.email}`}
                    className="hover:text-[#0E4B45] hover:underline"
                  >
                    {FOUNDATION_INFO.contact.email}
                  </a>
                </p>
                <p>
                  <a
                    href={`tel:${FOUNDATION_INFO.contact.phone}`}
                    className="hover:text-[#0E4B45] hover:underline"
                  >
                    {FOUNDATION_INFO.contact.phone}
                  </a>
                </p>
              </div>

              {/* Circular Dark Teal Social Icons */}
              <div className="flex items-center gap-2.5 pt-1">
                {SOCIAL_LINKS.map((soc) => (
                  <a
                    key={soc.name}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={soc.name}
                    title={soc.name}
                    className="w-9 h-9 rounded-full bg-[#0E4B45] hover:bg-[#155E56] text-white flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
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
        </div>

        {/* Bottom Bar: Copyright, Terms & Conditions, Privacy Policy */}
        <div className="pt-5 px-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#475569]">
          <p>
            © {new Date().getFullYear()} {FOUNDATION_INFO.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-4 font-medium text-[#0E4B45]">
            <Link href="/terms-and-conditions" className="hover:underline">
              Terms &amp; Conditions
            </Link>
            <span className="text-[#CBD5E1]">|</span>
            <Link href="/privacy-policy" className="hover:underline">
              Privacy Policy
            </Link>
          </div>
        </div>

        {/* Very Bottom Centered: Developed by Zarnetic */}
        <div className="mt-4 pt-3 border-t border-[#E6DEC8] text-center text-xs text-[#64748B]">
          Developed by{" "}
          <a
            href="https://www.zarnetic.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 font-bold text-[#0E4B45] hover:underline underline-offset-4"
          >
            <span>Zarnetic</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
