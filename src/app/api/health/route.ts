import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { isCloudinaryConfigured } from "@/lib/cloudinary";

export async function GET() {
  let mongodb = false;
  try {
    await connectDB();
    mongodb = true;
  } catch {
    mongodb = false;
  }

  const cashfree = Boolean(
    process.env.CASHFREE_APP_ID && process.env.CASHFREE_SECRET_KEY
  );
  const cloudinary = isCloudinaryConfigured();
  const smtp = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

  return NextResponse.json({
    ok: true,
    services: {
      mongodb,
      cloudinary,
      cashfree,
      cashfreeEnv: process.env.CASHFREE_ENV || "SANDBOX",
      smtp,
    },
  });
}
