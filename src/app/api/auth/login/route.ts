import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import { ensureSeeded } from "@/lib/seed";
import { AdminUser } from "@/models/AdminUser";
import { ADMIN_COOKIE_NAME, signAdminToken } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();
    const loginId = String(email || "").trim();
    if (!loginId || !password) {
      return NextResponse.json(
        { error: "Admin ID and password are required." },
        { status: 400 }
      );
    }

    const envId = (process.env.ADMIN_EMAIL || "Admin").trim();
    const envPass = process.env.ADMIN_PASSWORD || "Maryam786@@";

    // Always allow configured env Admin ID & Password
    if (loginId.toLowerCase() === envId.toLowerCase() && password === envPass) {
      const token = await signAdminToken({
        userId: "env-admin",
        email: envId,
        name: "Admin",
        role: "superadmin",
      });
      const res = NextResponse.json({
        user: { name: "Admin", email: envId, role: "superadmin" },
      });
      res.cookies.set(ADMIN_COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
      return res;
    }

    const dbOk = await ensureSeeded();
    if (dbOk) {
      await connectDB();
      const user = await AdminUser.findOne({ email: loginId.toLowerCase() });
      if (!user) {
        return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
      }
      const valid = await bcrypt.compare(password, user.passwordHash);
      if (!valid) {
        return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
      }

      const token = await signAdminToken({
        userId: String(user._id),
        email: user.email,
        name: user.name,
        role: user.role,
      });

      const res = NextResponse.json({
        user: { name: user.name, email: user.email, role: user.role },
      });
      res.cookies.set(ADMIN_COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
      return res;
    }

    return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
  } catch (err) {
    console.error("[Auth Login]", err);
    return NextResponse.json({ error: "Authentication failed." }, { status: 500 });
  }
}
