import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Inquiry } from "@/models/Inquiry";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();
    const inquiries = await Inquiry.find({}).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ inquiries });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message, inquiries: [] }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, type, subject, message, organization } = body;
    if (!name || !email || !phone || !subject || !message) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    try {
      await connectDB();
      const created = await Inquiry.create({
        name,
        email,
        phone,
        type: type || "contact",
        subject,
        message,
        organization,
      });
      return NextResponse.json({ inquiry: created, saved: true }, { status: 201 });
    } catch {
      return NextResponse.json(
        {
          inquiry: { name, email, phone, type, subject, message },
          saved: false,
          note: "Inquiry received (connect MongoDB to persist).",
        },
        { status: 201 }
      );
    }
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 400 });
  }
}
