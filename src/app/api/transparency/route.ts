import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { ensureSeeded, DEFAULT_TRANSPARENCY_DOCS } from "@/lib/seed";
import { TransparencyDoc } from "@/models/TransparencyDoc";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  const dbOk = await ensureSeeded();
  if (!dbOk) {
    return NextResponse.json({
      docs: DEFAULT_TRANSPARENCY_DOCS.map((d, i) => ({ ...d, _id: `doc-${i}` })),
      source: "fallback",
    });
  }

  await connectDB();
  const docs = await TransparencyDoc.find({}).sort({ createdAt: -1 }).lean();
  return NextResponse.json({ docs, source: "mongodb" });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();
    const body = await req.json();
    const doc = await TransparencyDoc.create(body);
    return NextResponse.json({ doc }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 400 });
  }
}
