"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, PlayCircle } from "lucide-react";

export interface AutoScrollMediaItem {
  id: string;
  url: string;
  type: "image" | "video";
  title?: string;
  subtitle?: string;
  badge?: string;
  href?: string;
}

interface AutoScrollMediaProps {
  items: AutoScrollMediaItem[];
  onItemClick?: (item: AutoScrollMediaItem) => void;
  cardWidthClass?: string;
  imageHeightClass?: string;
}

export function AutoScrollMedia({
  items,
  onItemClick,
  cardWidthClass = "w-64 sm:w-72",
  imageHeightClass = "h-44",
}: AutoScrollMediaProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || items.length <= 1) return;

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = now - lastTime;
      lastTime = now;

      if (!paused && el) {
        // Smooth ~36px/sec scroll
        el.scrollLeft += (dt * 0.036);
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0 && el.scrollLeft >= halfWidth) {
          el.scrollLeft -= halfWidth;
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [paused, items.length]);

  if (items.length === 0) return null;

  // Duplicate items for seamless infinite auto-scroll when there are 2+ items
  const displayItems = items.length > 1 ? [...items, ...items] : items;

  function scrollByAmount(delta: number) {
    const el = containerRef.current;
    if (!el) return;
    el.scrollBy({ left: delta, behavior: "smooth" });
  }

  return (
    <div
      className="relative group/carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => scrollByAmount(-300)}
            aria-label="Scroll left"
            className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/95 border border-[#E5E0D5] text-[#081F44] shadow-md items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-opacity hover:bg-[#155E56] hover:text-white"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount(300)}
            aria-label="Scroll right"
            className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/95 border border-[#E5E0D5] text-[#081F44] shadow-md items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-opacity hover:bg-[#155E56] hover:text-white"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </>
      )}

      <div
        ref={containerRef}
        className="flex gap-5 overflow-x-auto no-scrollbar scroll-smooth py-1"
        style={{ scrollbarWidth: "none" }}
      >
        {displayItems.map((item, idx) => {
          const cardBody = (
            <div className="group rounded-2xl border border-[#EAE2D3] overflow-hidden bg-[#FBF7EF]/50 hover:border-[#155E56] hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
              <div className={`relative ${imageHeightClass} w-full bg-[#081F44] overflow-hidden shrink-0`}>
                {item.type === "video" ? (
                  <div className="w-full h-full relative">
                    <video
                      src={item.url}
                      muted
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-white">
                      <PlayCircle className="w-10 h-10 text-[#E5A913] group-hover:scale-110 transition-transform" />
                      <span className="text-[11px] mt-1 font-mono">Field Video</span>
                    </div>
                  </div>
                ) : (
                  <Image
                    src={item.url}
                    alt={item.title || "Foundation field photo"}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                )}
                {item.badge && (
                  <span className="absolute bottom-2 left-2 bg-[#081F44]/85 text-white text-[10px] px-2.5 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
              </div>

              {(item.title || item.subtitle) && (
                <div className="p-3.5 bg-white flex-1">
                  {item.title && (
                    <h3 className="text-sm font-bold text-[#081F44] line-clamp-1">
                      {item.title}
                    </h3>
                  )}
                  {item.subtitle && (
                    <p className="text-xs text-[#475569] mt-0.5 line-clamp-1">
                      {item.subtitle}
                    </p>
                  )}
                </div>
              )}
            </div>
          );

          if (onItemClick) {
            return (
              <button
                key={`${item.id}-${idx}`}
                type="button"
                onClick={() => onItemClick(item)}
                className={`${cardWidthClass} shrink-0 text-left`}
              >
                {cardBody}
              </button>
            );
          }

          if (item.href) {
            return (
              <Link
                key={`${item.id}-${idx}`}
                href={item.href}
                className={`${cardWidthClass} shrink-0`}
              >
                {cardBody}
              </Link>
            );
          }

          return (
            <div key={`${item.id}-${idx}`} className={`${cardWidthClass} shrink-0`}>
              {cardBody}
            </div>
          );
        })}
      </div>
    </div>
  );
}
