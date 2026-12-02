"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Lock, ArrowLeft } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("Admin");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Invalid credentials");
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#155E56] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Public Website
        </Link>

        <div className="bg-white rounded-xl border border-[#E5E0D5] p-8 space-y-6 shadow-sm">
          <div className="space-y-3 text-center">
            <div className="flex justify-center">
              <Link href="/" aria-label="Go to homepage" className="hover:opacity-90 transition-opacity">
                <Image
                  src="/images/logo-green-yellow.png"
                  alt="Maryam Helping Hand Foundation"
                  width={150}
                  height={54}
                  className="object-contain"
                />
              </Link>
            </div>
            <h1 className="font-editorial text-2xl font-semibold text-[#0F1E25]">
              Foundation Admin Portal
            </h1>
            <p className="text-xs text-[#4A5960]">
              Manage programs, Cloudinary media, Cashfree 80G donations, and
              audit reports.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#0F1E25] mb-1">
                Admin ID
              </label>
              <input
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Admin"
                className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D2C5] bg-[#FAF9F5] text-sm focus:outline-none focus:border-[#155E56]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#0F1E25] mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D2C5] bg-[#FAF9F5] text-sm focus:outline-none focus:border-[#155E56]"
              />
            </div>

            {error && (
              <p className="text-xs text-red-700 bg-red-50 border border-red-200 p-2.5 rounded">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#155E56] hover:bg-[#0F4741] text-white font-semibold py-3 rounded-md text-sm transition-colors"
            >
              <Lock className="w-4 h-4" />
              <span>{loading ? "Signing in..." : "Sign In to Admin Panel"}</span>
            </button>
          </form>

          <p className="text-[11px] text-center text-[#4A5960] border-t border-[#F2EFE6] pt-4">
            Default dev credentials configured via <code>ADMIN_EMAIL</code> and{" "}
            <code>ADMIN_PASSWORD</code> in <code>.env.local</code>.
          </p>
        </div>
      </div>
    </div>
  );
}
