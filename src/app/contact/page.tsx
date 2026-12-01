"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FOUNDATION_INFO } from "@/lib/foundation";
import { MapPin, Phone, Mail, CheckCircle2, Send } from "lucide-react";

function ContactFormInner() {
  const searchParams = useSearchParams();
  const initialType =
    (searchParams.get("type") as "contact" | "volunteer" | "csr") || "contact";

  const [type, setType] = useState<"contact" | "volunteer" | "csr">(initialType);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organization, setOrganization] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          type,
          organization,
          subject,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit inquiry");
      setSuccess(true);
      setName("");
      setEmail("");
      setPhone("");
      setOrganization("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
      {/* Left Info */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-white rounded-xl border border-[#E5E0D5] p-6 space-y-5">
          <h2 className="font-editorial text-2xl font-semibold text-[#0F1E25]">
            Registered Office
          </h2>
          <div className="space-y-4 text-sm text-[#4A5960]">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#155E56] shrink-0 mt-0.5" />
              <span>{FOUNDATION_INFO.address.full}</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-[#155E56] shrink-0" />
              <span>
                {FOUNDATION_INFO.contact.phone} / {FOUNDATION_INFO.contact.altPhone}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-[#155E56] shrink-0" />
              <span>{FOUNDATION_INFO.contact.email}</span>
            </div>
          </div>
          <div className="pt-4 border-t border-[#F2EFE6] text-xs font-mono text-[#4A5960] space-y-1">
            <p>CIN: {FOUNDATION_INFO.cin}</p>
            <p>CSR-1 Reg: {FOUNDATION_INFO.csrNumber}</p>
            <p>NGO Darpan: {FOUNDATION_INFO.darpanId}</p>
          </div>
        </div>

        <div className="bg-[#0F1E25] text-white rounded-xl p-6 space-y-2">
          <p className="text-xs font-mono uppercase tracking-wider text-[#E5A913]">
            Corporate CSR Desk
          </p>
          <p className="font-editorial text-xl font-semibold">
            CSR-1 Approved Implementing Agency
          </p>
          <p className="text-xs text-[#CBD5D9] leading-relaxed">
            Companies seeking Schedule VII compliance in Education, Skill
            Development, Healthcare, or Women Empowerment can request our CSR
            project dossier and utilization framework.
          </p>
        </div>
      </div>

      {/* Right Form */}
      <div className="lg:col-span-7 bg-white rounded-xl border border-[#E5E0D5] p-6 sm:p-8">
        {success ? (
          <div className="py-10 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#155E56] mx-auto" />
            <h3 className="font-editorial text-2xl font-semibold text-[#0F1E25]">
              Thank You for Reaching Out
            </h3>
            <p className="text-sm text-[#4A5960] max-w-md mx-auto">
              Your message has been logged with our team. One of our Directors
              or program coordinators will respond within 24–48 hours.
            </p>
            <button
              type="button"
              onClick={() => setSuccess(false)}
              className="text-sm font-semibold text-[#155E56] hover:underline"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5960]">
                Inquiry Type
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "contact", label: "General Contact" },
                    { id: "volunteer", label: "Volunteer" },
                    { id: "csr", label: "CSR Partnership" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setType(opt.id)}
                    className={`py-2.5 px-3 rounded-md text-xs font-semibold border transition-colors ${
                      type === opt.id
                        ? "bg-[#155E56] text-white border-[#155E56]"
                        : "bg-[#FAF9F5] text-[#0F1E25] border-[#E5E0D5]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#0F1E25] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D2C5] bg-[#FAF9F5] text-sm focus:outline-none focus:border-[#155E56]"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#0F1E25] mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D2C5] bg-[#FAF9F5] text-sm focus:outline-none focus:border-[#155E56]"
                  placeholder="+91 98XXXXXXXX"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#0F1E25] mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D2C5] bg-[#FAF9F5] text-sm focus:outline-none focus:border-[#155E56]"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#0F1E25] mb-1">
                  Organization / Company (Optional)
                </label>
                <input
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D2C5] bg-[#FAF9F5] text-sm focus:outline-none focus:border-[#155E56]"
                  placeholder="Company or Institution"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#0F1E25] mb-1">
                Subject *
              </label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D2C5] bg-[#FAF9F5] text-sm focus:outline-none focus:border-[#155E56]"
                placeholder="How can we collaborate?"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#0F1E25] mb-1">
                Message *
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D2C5] bg-[#FAF9F5] text-sm focus:outline-none focus:border-[#155E56]"
                placeholder="Share details of your inquiry, volunteering interest, or CSR proposal..."
              />
            </div>

            {error && (
              <p className="text-xs text-red-600 bg-red-50 p-3 rounded-md">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 bg-[#155E56] hover:bg-[#0F4741] disabled:opacity-60 text-white font-semibold px-6 py-3 rounded-md text-sm transition-colors"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? "Submitting..." : "Submit Inquiry"}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FBF7EF]">
      <Navbar />
      <main className="flex-1 py-8 space-y-8">
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden bg-[#D4F0E3] rounded-3xl p-8 sm:p-12 border border-[#BEE5D3] space-y-3">
            <div className="pointer-events-none absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-[#155E56]/10 animate-float-slow" />
            <p className="text-xs font-mono uppercase tracking-widest text-[#155E56] font-bold">
              Connect With Us
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold text-[#08332E]">
              Contact, Volunteering &amp; CSR Partnerships
            </h1>
            <p className="text-sm sm:text-base text-[#1E4D45] max-w-2xl">
              Reach our East Delhi headquarters for volunteering, beneficiary
              referrals, or corporate CSR collaborations.
            </p>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
          <Suspense fallback={<div>Loading contact form...</div>}>
            <ContactFormInner />
          </Suspense>
        </section>
      </main>
      <Footer />
    </div>
  );
}
