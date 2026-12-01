"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, HeartHandshake, ArrowRight } from "lucide-react";

const SLIDES = [
  {
    tag: "WE CARE · EDUCATION & LITERACY",
    title: "Empowering First-Generation Learners Across East Delhi",
    subtitle:
      "Providing free foundational education, books, uniforms, and digital literacy support to children from underserved families in Old Mustafabad & Karawal Nagar.",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1800&q=80",
    ctaLabel: "Support Education (80G)",
    ctaHref: "/donate",
    secondaryLabel: "Explore Programs",
    secondaryHref: "/programs",
  },
  {
    tag: "WOMEN EMPOWERMENT & SKILL HUBS",
    title: "Building Self-Reliant Livelihoods for Women & Youth",
    subtitle:
      "Vocational tailoring, embroidery, and micro-enterprise centres across Delhi and Ghaziabad helping women achieve financial independence with dignity.",
    image:
      "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1800&q=80",
    ctaLabel: "Partner Under CSR-1",
    ctaHref: "/contact?type=csr",
    secondaryLabel: "View Skill Programs",
    secondaryHref: "/programs?category=Vocational+Training",
  },
  {
    tag: "RATION SECURITY & PRIMARY HEALTH",
    title: "Reaching Every Vulnerable Household in Delhi, UP & Rajasthan",
    subtitle:
      "Monthly dry-ration kits for widows and elderly citizens alongside neighborhood diagnostic camps and maternal health support.",
    image:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1800&q=80",
    ctaLabel: "Donate Ration Kit (₹1,100)",
    ctaHref: "/donate",
    secondaryLabel: "View Transparency Report",
    secondaryHref: "/transparency",
  },
];

export function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const current = SLIDES[index];

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8">
      <div className="relative w-full h-[420px] sm:h-[480px] lg:h-[520px] rounded-3xl overflow-hidden bg-[#081F44] shadow-md">
        {SLIDES.map((slide, i) => (
          <div
            key={slide.title}
            className={`absolute inset-0 transition-opacity duration-700 ${
              i === index ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className={`object-cover object-center ${
                i === index ? "animate-kenburns" : ""
              }`}
              priority={i === 0}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#081F44]/90 via-[#081F44]/60 to-transparent" />
          </div>
        ))}

        {/* Content */}
        <div className="relative z-20 h-full flex flex-col justify-end sm:justify-center px-7 sm:px-14 pb-14 sm:pb-0">
          <div className="max-w-xl space-y-4">
            <span className="inline-block bg-[#E5A913] text-[#081F44] text-[11px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full">
              {current.tag}
            </span>

            <h1 className="text-2xl sm:text-4xl lg:text-[2.6rem] font-bold text-white leading-[1.15]">
              {current.title}
            </h1>

            <p className="text-xs sm:text-base text-slate-200 leading-relaxed">
              {current.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={current.ctaHref}
                className="inline-flex items-center gap-2 bg-[#155E56] hover:bg-[#0F4741] text-white font-semibold px-5 py-3 rounded-full text-xs sm:text-sm transition-colors shadow"
              >
                <HeartHandshake className="w-4 h-4 text-[#E5A913]" />
                <span>{current.ctaLabel}</span>
              </Link>
              <Link
                href={current.secondaryHref}
                className="inline-flex items-center gap-1.5 bg-white/15 hover:bg-white/25 backdrop-blur-xs text-white border border-white/30 font-semibold px-5 py-3 rounded-full text-xs sm:text-sm transition-colors"
              >
                <span>{current.secondaryLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Circular Gold Prev/Next Buttons (like Reliance Foundation screenshot) */}
        <button
          type="button"
          onClick={() =>
            setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)
          }
          aria-label="Previous slide"
          className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-[#E5A913] hover:bg-[#d49a0e] text-[#081F44] flex items-center justify-center shadow-md transition-transform hover:scale-105"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => setIndex((prev) => (prev + 1) % SLIDES.length)}
          aria-label="Next slide"
          className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-[#E5A913] hover:bg-[#d49a0e] text-[#081F44] flex items-center justify-center shadow-md transition-transform hover:scale-105"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Bottom Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-7 bg-[#E5A913]" : "w-2 bg-white/50 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
