"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export function NewsletterCard() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Newsletter Subscriber",
          email,
          phone: "0000000000",
          type: "contact",
          subject: "Newsletter & Field Updates Subscription",
          message: `Subscribed to Maryam Helping Hand Foundation updates with email: ${email}`,
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("done");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
      <div className="relative overflow-hidden bg-[#D4F0E3] rounded-3xl px-6 py-12 sm:px-12 text-center space-y-5 border border-[#BEE5D3]">
        {/* Subtle Moving Decorative Circles */}
        <div className="pointer-events-none absolute -top-10 -left-10 w-40 h-40 rounded-full bg-[#155E56]/10 animate-float-slow" />
        <div className="pointer-events-none absolute -bottom-12 -right-8 w-48 h-48 rounded-full bg-[#E5A913]/15 animate-float-reverse" />

        <div className="relative z-10 space-y-2 max-w-xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#08332E]">
            Sign up for our latest updates
          </h2>
          <p className="text-sm text-[#1E4D45]">
            Receive field stories, annual audit reports, and upcoming community
            drives from Maryam Helping Hand Foundation.
          </p>
        </div>

        {status === "done" ? (
          <div className="inline-flex items-center gap-2 bg-white px-5 py-3 rounded-full text-sm font-semibold text-[#155E56] shadow-xs">
            <CheckCircle2 className="w-4 h-4" />
            <span>Thank you for subscribing to our updates!</span>
          </div>
        ) : (
          <form
            onSubmit={handleSubscribe}
            className="max-w-md mx-auto flex flex-col sm:flex-row items-center gap-3"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="w-full flex-1 px-5 py-3 rounded-full bg-white text-sm text-[#0F172A] border border-[#BDE2D0] focus:outline-none focus:border-[#0B3B36]"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full sm:w-auto bg-[#0B3B36] hover:bg-[#072925] text-white font-semibold px-7 py-3 rounded-full text-sm transition-colors shadow-xs shrink-0"
            >
              {status === "loading" ? "Subscribing..." : "Subscribe"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
