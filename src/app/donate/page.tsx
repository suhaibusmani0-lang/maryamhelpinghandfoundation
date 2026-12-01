"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { load } from "@cashfreepayments/cashfree-js";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FOUNDATION_INFO } from "@/lib/foundation";
import {
  ShieldCheck,
  HeartHandshake,
  FileCheck2,
  Lock,
  CheckCircle2,
} from "lucide-react";

interface ProgramOption {
  _id: string;
  title: string;
  slug: string;
}

const PRESET_AMOUNTS = [1100, 2500, 5100, 11000, 25000];

function DonateFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialProgramSlug = searchParams.get("program") || "";

  const [programs, setPrograms] = useState<ProgramOption[]>([]);
  const [selectedProgramSlug, setSelectedProgramSlug] = useState(initialProgramSlug);
  const [frequency, setFrequency] = useState<"one-time" | "monthly">("one-time");
  const [amount, setAmount] = useState<number>(2500);
  const [customAmount, setCustomAmount] = useState<string>("");

  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [donorPhone, setDonorPhone] = useState("");
  const [donorPan, setDonorPan] = useState("");
  const [donorAddress, setDonorAddress] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [demoModal, setDemoModal] = useState<{
    orderId: string;
    amount: number;
  } | null>(null);

  useEffect(() => {
    fetch("/api/programs")
      .then((r) => r.json())
      .then((d) => setPrograms(d.programs || []))
      .catch(() => null);
  }, []);

  const finalAmount = customAmount ? Number(customAmount) : amount;
  const selectedProgram = programs.find((p) => p.slug === selectedProgramSlug);

  async function handleDonate(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!finalAmount || finalAmount < 10) {
      setError("Minimum donation amount is ₹10.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/donations/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          donorName,
          donorEmail,
          donorPhone,
          donorPan,
          donorAddress,
          amount: finalAmount,
          programId: selectedProgram?._id,
          programTitle: selectedProgram?.title || "General Charitable Fund",
          frequency,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unable to start payment.");

      if (data.mode === "cashfree" && data.paymentSessionId) {
        const cashfree = await load({
          mode: data.env === "production" ? "production" : "sandbox",
        });
        await cashfree.checkout({
          paymentSessionId: data.paymentSessionId,
          redirectTarget: "_self",
        });
      } else {
        setDemoModal({ orderId: data.orderId, amount: data.amount });
      }
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  async function handleConfirmDemo() {
    if (!demoModal) return;
    setLoading(true);
    try {
      const res = await fetch("/api/donations/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: demoModal.orderId,
          demoConfirm: true,
        }),
      });
      if (!res.ok) throw new Error("Verification failed");
      router.push(`/donate/receipt/${demoModal.orderId}`);
    } catch (err) {
      setError((err as Error).message);
      setLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      {/* Left: Donation Form */}
      <form
        onSubmit={handleDonate}
        className="lg:col-span-7 bg-white rounded-xl border border-[#E5E0D5] p-6 sm:p-8 space-y-6"
      >
        <div className="flex items-center justify-between border-b border-[#F2EFE6] pb-4">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#0F1E25]">
              Make a Contribution
            </h2>
            <p className="text-xs text-[#4A5960] mt-0.5">
              Secured by Cashfree Payments · Instant 80G Tax Receipt
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-mono bg-[#155E56]/10 text-[#155E56] px-2.5 py-1 rounded">
            <Lock className="w-3.5 h-3.5" />
            256-Bit SSL
          </span>
        </div>

        {/* Frequency */}
        <div className="grid grid-cols-2 gap-2 bg-[#FAF9F5] p-1 rounded-lg border border-[#E5E0D5]">
          {(["one-time", "monthly"] as const).map((freq) => (
            <button
              key={freq}
              type="button"
              onClick={() => setFrequency(freq)}
              className={`py-2 rounded-md text-xs font-semibold capitalize transition-colors ${
                frequency === freq
                  ? "bg-[#155E56] text-white"
                  : "text-[#4A5960] hover:text-[#0F1E25]"
              }`}
            >
              {freq === "one-time" ? "One-Time Donation" : "Monthly Support"}
            </button>
          ))}
        </div>

        {/* Amount Presets */}
        <div className="space-y-2.5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5960]">
            Select Amount (INR)
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
            {PRESET_AMOUNTS.map((val) => {
              const active = !customAmount && amount === val;
              return (
                <button
                  key={val}
                  type="button"
                  onClick={() => {
                    setAmount(val);
                    setCustomAmount("");
                  }}
                  className={`py-2.5 px-2 rounded-md text-sm font-semibold border transition-colors ${
                    active
                      ? "bg-[#155E56] text-white border-[#155E56]"
                      : "bg-[#FAF9F5] text-[#0F1E25] border-[#D8D2C5] hover:border-[#155E56]"
                  }`}
                >
                  ₹{val.toLocaleString("en-IN")}
                </button>
              );
            })}
          </div>
          <input
            type="number"
            min={10}
            value={customAmount}
            onChange={(e) => setCustomAmount(e.target.value)}
            placeholder="Or enter custom amount (₹)"
            className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D2C5] bg-[#FAF9F5] text-sm focus:outline-none focus:border-[#155E56]"
          />
        </div>

        {/* Program Selection */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5960] mb-1.5">
            Allocate To Program
          </label>
          <select
            value={selectedProgramSlug}
            onChange={(e) => setSelectedProgramSlug(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D2C5] bg-[#FAF9F5] text-sm focus:outline-none focus:border-[#155E56]"
          >
            <option value="">General Charitable Fund (Where Most Needed)</option>
            {programs.map((p) => (
              <option key={p._id} value={p.slug}>
                {p.title}
              </option>
            ))}
          </select>
        </div>

        {/* Donor Details for 80G */}
        <div className="space-y-4 pt-2 border-t border-[#F2EFE6]">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#155E56]">
            Donor Details (For Official 80G Tax Receipt)
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#0F1E25] mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                placeholder="As per PAN / Aadhaar"
                className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D2C5] bg-[#FAF9F5] text-sm focus:outline-none focus:border-[#155E56]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1E25] mb-1">
                Mobile Number *
              </label>
              <input
                type="tel"
                required
                value={donorPhone}
                onChange={(e) => setDonorPhone(e.target.value)}
                placeholder="10-digit mobile"
                className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D2C5] bg-[#FAF9F5] text-sm focus:outline-none focus:border-[#155E56]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#0F1E25] mb-1">
                Email Address (Receipt sent here) *
              </label>
              <input
                type="email"
                required
                value={donorEmail}
                onChange={(e) => setDonorEmail(e.target.value)}
                placeholder="donor@example.com"
                className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D2C5] bg-[#FAF9F5] text-sm focus:outline-none focus:border-[#155E56]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1E25] mb-1">
                PAN Number (Required for 80G Exemption)
              </label>
              <input
                type="text"
                maxLength={10}
                value={donorPan}
                onChange={(e) => setDonorPan(e.target.value.toUpperCase())}
                placeholder="ABCDE1234F"
                className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D2C5] bg-[#FAF9F5] text-sm font-mono uppercase focus:outline-none focus:border-[#155E56]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#0F1E25] mb-1">
              City / Address (Optional)
            </label>
            <input
              type="text"
              value={donorAddress}
              onChange={(e) => setDonorAddress(e.target.value)}
              placeholder="City, State, PIN"
              className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D2C5] bg-[#FAF9F5] text-sm focus:outline-none focus:border-[#155E56]"
            />
          </div>
        </div>

        {error && (
          <p className="text-xs text-red-700 bg-red-50 border border-red-200 p-3 rounded-md">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full inline-flex items-center justify-center gap-2.5 bg-[#155E56] hover:bg-[#0F4741] disabled:opacity-60 text-white font-semibold py-4 px-6 rounded-md text-base transition-colors shadow-sm"
        >
          <HeartHandshake className="w-5 h-5 text-[#E5A913]" />
          <span>
            {loading
              ? "Initiating Cashfree Checkout..."
              : `Proceed to Pay ₹${(finalAmount || 0).toLocaleString("en-IN")}`}
          </span>
        </button>
      </form>

      {/* Right: 80G & Statutory Assurance */}
      <aside className="lg:col-span-5 space-y-5">
        <div className="bg-[#0F1E25] text-white rounded-xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#E5A913]">
            <FileCheck2 className="w-4 h-4" />
            <span>Section 80G Tax Benefit</span>
          </div>
          <h3 className="font-editorial text-2xl font-semibold">
            50% Income Tax Deduction Under Section 80G(5)
          </h3>
          <p className="text-sm text-[#CBD5D9] leading-relaxed">
            Donations to {FOUNDATION_INFO.name} are eligible for tax exemption
            under Form 10AC Provisional Approval. Your official 80G receipt is
            generated immediately upon payment confirmation.
          </p>
          <div className="bg-[#152831] border border-[#243D49] rounded-lg p-4 space-y-2 text-xs font-mono">
            <div className="flex justify-between">
              <span className="text-[#94A7AE]">80G URN:</span>
              <span>{FOUNDATION_INFO.reg80G.urn}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#94A7AE]">12A URN:</span>
              <span>{FOUNDATION_INFO.reg12A.urn}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#94A7AE]">Foundation PAN:</span>
              <span>{FOUNDATION_INFO.pan}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#94A7AE]">Validity:</span>
              <span>{FOUNDATION_INFO.reg80G.validity}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-[#E5E0D5] p-6 space-y-3">
          <h4 className="font-semibold text-sm text-[#0F1E25] flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#155E56]" />
            What Your Contribution Supports
          </h4>
          <ul className="space-y-2.5 text-xs text-[#4A5960]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#155E56] shrink-0 mt-0.5" />
              <span>
                <strong>₹1,100</strong> provides a complete monthly dry-ration kit
                for one vulnerable household.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#155E56] shrink-0 mt-0.5" />
              <span>
                <strong>₹2,500</strong> funds books, uniforms, and tuition for a
                first-generation learner for 3 months.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#155E56] shrink-0 mt-0.5" />
              <span>
                <strong>₹5,100</strong> sponsors one woman&apos;s vocational
                tailoring training & certification.
              </span>
            </li>
          </ul>
        </div>
      </aside>

      {/* Sandbox Demo Modal when Cashfree keys aren't configured yet */}
      {demoModal && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <p className="text-xs font-mono uppercase tracking-wider text-[#E5A913] font-semibold">
              Cashfree Sandbox Demo Mode
            </p>
            <h3 className="font-editorial text-2xl font-semibold text-[#0F1E25]">
              Complete Test Payment
            </h3>
            <p className="text-sm text-[#4A5960]">
              Cashfree API keys are not set in <code>.env.local</code> yet. You
              can simulate a successful payment for Order{" "}
              <span className="font-mono text-[#0F1E25]">{demoModal.orderId}</span>{" "}
              (₹{demoModal.amount.toLocaleString("en-IN")}) to test the instant
              80G Receipt & MongoDB logging.
            </p>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={handleConfirmDemo}
                disabled={loading}
                className="flex-1 bg-[#155E56] hover:bg-[#0F4741] text-white font-semibold py-2.5 px-4 rounded-md text-sm"
              >
                {loading ? "Generating 80G Receipt..." : "Simulate Paid & Issue 80G"}
              </button>
              <button
                type="button"
                onClick={() => setDemoModal(null)}
                className="px-4 py-2.5 rounded-md border border-[#E5E0D5] text-sm font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DonatePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FBF7EF]">
      <Navbar />
      <main className="flex-1 py-8 space-y-8">
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden bg-[#FDE8B4] rounded-3xl p-8 sm:p-12 border border-[#F5D88E] space-y-3">
            <div className="pointer-events-none absolute -right-10 -top-10 w-44 h-44 rounded-full bg-[#E5A913]/25 animate-float-slow" />
            <p className="text-xs font-mono uppercase tracking-widest text-[#7C4A03] font-bold">
              Transparent Giving · 80G Tax Exempt
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold text-[#2D1B00]">
              Donate to Maryam Helping Hand Foundation
            </h1>
            <p className="text-sm sm:text-base text-[#5C3D0A] max-w-2xl">
              84% of every contribution goes directly to grassroots education,
              skill centres, ration relief, and medical aid.
            </p>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
          <Suspense fallback={<div>Loading donation checkout...</div>}>
            <DonateFormInner />
          </Suspense>
        </section>
      </main>
      <Footer />
    </div>
  );
}
