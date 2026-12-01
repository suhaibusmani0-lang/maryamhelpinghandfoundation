import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { ensureSeeded, DEFAULT_PROGRAMS } from "@/lib/seed";
import { Program } from "@/models/Program";
import { getAdminSession } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const category = req.nextUrl.searchParams.get("category");
  const featured = req.nextUrl.searchParams.get("featured");

  const dbOk = await ensureSeeded();
  if (!dbOk) {
    let items = [...DEFAULT_PROGRAMS].map((p, idx) => ({ ...p, _id: `seed-${idx}` }));
    if (category && category !== "All") {
      items = items.filter((p) => p.category === category);
    }
    if (featured === "true") {
      items = items.filter((p) => p.featured);
    }
    return NextResponse.json({ programs: items, source: "fallback" });
  }

  await connectDB();
  const query: Record<string, unknown> = {};
  if (category && category !== "All") query.category = category;
  if (featured === "true") query.featured = true;

  const programs = await Program.find(query).sort({ featured: -1, createdAt: -1 }).lean();
  return NextResponse.json({ programs, source: "mongodb" });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();
    const body = await req.json();
    const slug =
      body.slug ||
      String(body.title || "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const created = await Program.create({
      ...body,
      slug,
    });
    return NextResponse.json({ program: created }, { status: 201 });
  } catch (err) {
    console.error("[Programs POST]", err);
    return NextResponse.json(
      { error: (err as Error).message || "Failed to create program" },
      { status: 400 }
    );
  }
}
