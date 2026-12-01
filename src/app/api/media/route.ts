import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { ensureSeeded, DEFAULT_MEDIA_ITEMS } from "@/lib/seed";
import { MediaItem } from "@/models/MediaItem";
import { getAdminSession } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const category = req.nextUrl.searchParams.get("category");
  const mediaType = req.nextUrl.searchParams.get("type");

  const dbOk = await ensureSeeded();
  if (!dbOk) {
    let items = [...DEFAULT_MEDIA_ITEMS].map((m, idx) => ({ ...m, _id: `media-${idx}` }));
    if (category && category !== "All") items = items.filter((m) => m.category === category);
    if (mediaType && mediaType !== "all") items = items.filter((m) => m.mediaType === mediaType);
    return NextResponse.json({ media: items, source: "fallback" });
  }

  await connectDB();
  const query: Record<string, unknown> = {};
  if (category && category !== "All") query.category = category;
  if (mediaType && mediaType !== "all") query.mediaType = mediaType;

  const media = await MediaItem.find(query).sort({ createdAt: -1 }).lean();
  return NextResponse.json({ media, source: "mongodb" });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();
    const body = await req.json();
    const created = await MediaItem.create(body);
    return NextResponse.json({ mediaItem: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 400 });
  }
}
