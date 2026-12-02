"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  HeartHandshake,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";

const FOCUS_PILLARS = [
  { label: "Education & Literacy", href: "/programs?category=Education+%26+Literacy" },
  { label: "Vocational Training", href: "/programs?category=Vocational+Training" },
  { label: "Ration & Relief", href: "/programs?category=Ration+%26+Relief" },
  { label: "Medical Aid", href: "/programs?category=Medical+Aid" },
  { label: "Women Empowerment", href: "/programs?category=Women+Empowerment" },
  { label: "Youth & Sports", href: "/programs?category=Youth+%26+Sports" },
];

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/programs", label: "What We Do", hasDropdown: true },
  { href: "/gallery", label: "Field Media" },
  { href: "/transparency", label: "Transparency" },
  { href: "/contact", label: "Contact & CSR" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#E2E8F0] shadow-xs no-print">
      {/* Top Institutional Bar (Reliance Foundation Deep Navy) */}
      <div className="bg-[#0B2B5B] text-white text-[11px] py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 font-mono tracking-tight">
            <span className="inline-flex items-center gap-1 text-[#E5A913] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              Section 8 Non-Profit
            </span>
            <span className="hidden sm:inline text-white/30">|</span>
            <span className="hidden sm:inline text-white/90">
              80G Tax Exempt: AAQCM3113PF20241
            </span>
            <span className="hidden md:inline text-white/30">|</span>
            <span className="hidden md:inline text-white/90">
              CSR-1: CSR00121535
            </span>
          </div>
          <div className="flex items-center gap-4 text-white/90">
            <span className="hidden sm:inline">Darpan ID: DL/2023/0346354</span>
            <Link
              href="/admin"
              className="text-[#E5A913] hover:underline font-semibold"
            >
              Admin Portal
            </Link>
          </div>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <Link
          href="/"
          aria-label="Go to homepage"
          onClick={() => setOpen(false)}
          className="flex items-center gap-3 shrink-0 cursor-pointer relative z-10"
        >
          <div className="relative w-40 h-14 overflow-hidden flex items-center">
            <Image
              src="/images/logo-green-yellow.png"
              alt="Maryam Helping Hand Foundation"
              width={165}
              height={165}
              className="object-contain object-center scale-110 -mt-1"
              priority
            />
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            if (item.hasDropdown) {
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 px-3.5 py-2.5 rounded-md text-sm font-semibold transition-colors ${
                      active
                        ? "text-[#0B2B5B] bg-[#F4F7FA]"
                        : "text-[#334155] hover:text-[#0B2B5B] hover:bg-[#F4F7FA]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </Link>

                  {dropdownOpen && (
                    <div className="absolute left-0 top-full w-60 bg-white border border-[#E2E8F0] rounded-lg shadow-xl py-2 z-50">
                      {FOCUS_PILLARS.map((pillar) => (
                        <Link
                          key={pillar.label}
                          href={pillar.href}
                          className="block px-4 py-2 text-xs font-medium text-[#334155] hover:bg-[#F4F7FA] hover:text-[#0B2B5B]"
                        >
                          {pillar.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2.5 rounded-md text-sm font-semibold transition-colors ${
                  active
                    ? "text-[#0B2B5B] bg-[#F4F7FA]"
                    : "text-[#334155] hover:text-[#0B2B5B] hover:bg-[#F4F7FA]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/donate"
            className="inline-flex items-center gap-2 bg-[#0B2B5B] hover:bg-[#071D3F] text-white text-sm font-semibold px-5 py-2.5 rounded-md transition-colors shadow-sm"
          >
            <HeartHandshake className="w-4 h-4 text-[#E5A913]" />
            <span>Donate (80G)</span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 rounded-md border border-[#E2E8F0] text-[#0B2B5B]"
            aria-label="Toggle Menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="lg:hidden border-t border-[#E2E8F0] bg-white px-4 py-4 space-y-1">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block px-3 py-2.5 rounded-md text-sm font-semibold ${
                  active
                    ? "bg-[#F4F7FA] text-[#0B2B5B]"
                    : "text-[#334155] hover:bg-[#F4F7FA]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
