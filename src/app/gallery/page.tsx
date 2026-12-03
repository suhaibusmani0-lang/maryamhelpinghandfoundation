"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { AutoScrollMedia } from "@/components/AutoScrollMedia";
import { PlayCircle, X, MapPin, ImageIcon, Video } from "lucide-react";

interface MediaItemClient {
  _id: string;
  title: string;
  caption?: string;
  category: string;
  mediaType: "image" | "video";
  cloudinaryUrl: string;
  location?: string;
}

const CATEGORIES = [
  "All",
  "Education & Literacy",
  "Vocational Training",
  "Ration & Relief",
  "Medical Aid",
  "Women Empowerment",
  "Community Events",
];

export default function GalleryPage() {
  const [items, setItems] = useState<MediaItemClient[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const [mediaType, setMediaType] = useState<"all" | "image" | "video">("all");
  const [selected, setSelected] = useState<MediaItemClient | null>(null);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category !== "All") params.set("category", category);
    if (mediaType !== "all") params.set("type", mediaType);

    fetch(`/api/media?${params.toString()}`)
      .then((r) => r.json())
      .then((data) => {
        setItems(data.media || []);
      })
      .finally(() => setLoading(false));
  }, [category, mediaType]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF7EF]">
      <Navbar />

      <main className="flex-1 py-8 space-y-8">
        <Reveal className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden bg-[#D4F0E3] rounded-3xl p-8 sm:p-12 border border-[#BEE5D3] space-y-5">
            <div className="pointer-events-none absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-[#155E56]/10 animate-float-reverse" />
            <p className="text-xs font-mono uppercase tracking-widest text-[#155E56] font-bold">
              Cloudinary Media Archive
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold text-[#08332E]">
              Field Photos &amp; Documentary Videos
            </h1>
            <p className="text-sm sm:text-base text-[#1E4D45] max-w-2xl">
              Authentic moments from our education centres, ration drives, health
              camps, and vocational workshops across Delhi, Ghaziabad, and
              Bharatpur.
            </p>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 relative z-10">
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      category === cat
                        ? "bg-[#081F44] text-white shadow-xs"
                        : "bg-white/90 text-[#081F44] hover:bg-white"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="inline-flex rounded-full border border-[#BEE5D3] bg-white p-1 self-start">
                {(["all", "image", "video"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setMediaType(t)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition-colors ${
                      mediaType === t
                        ? "bg-[#155E56] text-white"
                        : "text-[#475569] hover:text-[#081F44]"
                    }`}
                  >
                    {t === "image" && <ImageIcon className="w-3.5 h-3.5" />}
                    {t === "video" && <Video className="w-3.5 h-3.5" />}
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {!loading && items.length > 1 && (
          <Reveal delay={60} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl border border-[#EAE2D3] p-5 sm:p-6 space-y-3 shadow-xs">
              <div className="flex items-center justify-between">
                <p className="text-xs font-mono uppercase tracking-widest text-[#155E56] font-bold">
                  Auto-Scrolling Highlights ({items.length})
                </p>
                <span className="text-[11px] text-[#64748B]">Hover to pause · Click to view</span>
              </div>
              <AutoScrollMedia
                cardWidthClass="w-60 sm:w-64"
                imageHeightClass="h-40"
                items={items.map((item) => ({
                  id: item._id,
                  url: item.cloudinaryUrl,
                  type: item.mediaType,
                  title: item.title,
                  subtitle: item.location,
                  badge: item.category,
                }))}
                onItemClick={(clicked) => {
                  const found = items.find((i) => i._id === clicked.id);
                  if (found) setSelected(found);
                }}
              />
            </div>
          </Reveal>
        )}

        <Reveal delay={100} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-72 rounded-3xl bg-white/80 animate-pulse border border-[#EAE2D3]"
                />
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="bg-white border border-[#EAE2D3] rounded-3xl p-12 text-center space-y-2">
              <p className="text-xl font-bold text-[#081F44]">
                No media items match this filter yet.
              </p>
              <p className="text-sm text-[#475569]">
                Admins can upload new field photos and videos directly to
                Cloudinary from the Admin Panel.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((item) => (
                <button
                  key={item._id}
                  type="button"
                  onClick={() => setSelected(item)}
                  className="text-left group bg-white rounded-3xl border border-[#EAE2D3] overflow-hidden hover:border-[#155E56] hover:-translate-y-1 hover:shadow-md transition-all duration-300"
                >
                  <div className="relative h-60 w-full bg-[#081F44] overflow-hidden">
                    {item.mediaType === "video" ? (
                      <>
                        <video
                          src={item.cloudinaryUrl}
                          className="w-full h-full object-cover opacity-80"
                          muted
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <PlayCircle className="w-14 h-14 text-[#E5A913] drop-shadow group-hover:scale-110 transition-transform" />
                        </div>
                      </>
                    ) : (
                      <Image
                        src={item.cloudinaryUrl}
                        alt={item.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                    <span className="absolute top-3 left-3 bg-[#081F44]/90 text-white text-[11px] font-semibold px-3 py-1 rounded-full">
                      {item.category}
                    </span>
                  </div>
                  <div className="p-5 space-y-1.5">
                    <h3 className="font-bold text-base text-[#081F44]">
                      {item.title}
                    </h3>
                    {item.caption && (
                      <p className="text-xs text-[#475569] line-clamp-2">
                        {item.caption}
                      </p>
                    )}
                    {item.location && (
                      <p className="inline-flex items-center gap-1 text-[11px] text-[#155E56] font-semibold pt-1">
                        <MapPin className="w-3 h-3" />
                        {item.location}
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </Reveal>
      </main>

      {/* Lightbox Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#EAE2D3]">
              <div>
                <h3 className="font-bold text-base text-[#081F44]">
                  {selected.title}
                </h3>
                <p className="text-xs text-[#475569]">
                  {selected.category} · {selected.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-1.5 rounded-full hover:bg-[#FBF7EF]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-black flex items-center justify-center max-h-[75vh]">
              {selected.mediaType === "video" ? (
                <video
                  src={selected.cloudinaryUrl}
                  controls
                  autoPlay
                  className="max-h-[75vh] w-full"
                />
              ) : (
                <img
                  src={selected.cloudinaryUrl}
                  alt={selected.title}
                  className="max-h-[75vh] w-auto object-contain"
                />
              )}
            </div>
            {selected.caption && (
              <p className="p-4 text-sm text-[#475569] bg-[#FBF7EF]">
                {selected.caption}
              </p>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
