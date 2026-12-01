"use client";

import React, { useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FOUNDATION_INFO } from "@/lib/foundation";
import { Printer, CheckCircle2, ArrowLeft, ShieldCheck } from "lucide-react";

interface DonationReceipt {
  orderId: string;
  cfPaymentId?: string;
  donorName: string;
  donorEmail: string;
  donorPhone: string;
  donorPan?: string;
  donorAddress?: string;
  amount: number;
  programTitle: string;
  status: string;
  receiptNumber?: string;
  paidAt?: string;
  createdAt?: string;
}

export default function ReceiptPage() {
  const params = useParams<{ orderId: string }>();
  const searchParams = useSearchParams();
  const orderId = params.orderId;
  const shouldVerify = searchParams.get("verify") === "true";

  const [donation, setDonation] = useState<DonationReceipt | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadReceipt() {
      try {
        if (shouldVerify) {
          await fetch("/api/donations/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ orderId }),
          });
        }
        const res = await fetch(`/api/donations/${orderId}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Receipt not found");
        setDonation(data.donation);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    }
    loadReceipt();
  }, [orderId, shouldVerify]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5]">
      <Navbar />

      <main className="flex-1 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="flex items-center justify-between no-print">
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#155E56] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Donate</span>
            </Link>

            {donation && donation.status === "PAID" && (
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 bg-[#155E56] hover:bg-[#0F4741] text-white text-sm font-semibold px-4 py-2.5 rounded-md"
              >
                <Printer className="w-4 h-4" />
                <span>Print / Save 80G PDF</span>
              </button>
            )}
          </div>

          {loading ? (
            <div className="bg-white border border-[#E5E0D5] rounded-xl p-12 text-center text-sm text-[#4A5960]">
              Verifying payment & generating your 80G receipt...
            </div>
          ) : error || !donation ? (
            <div className="bg-white border border-[#E5E0D5] rounded-xl p-10 text-center space-y-3">
              <p className="font-editorial text-xl text-[#0F1E25]">
                {error || "Receipt could not be loaded."}
              </p>
              <p className="text-xs text-[#4A5960]">
                Order Reference: <span className="font-mono">{orderId}</span>
              </p>
            </div>
          ) : (
            <div className="bg-white border-2 border-[#0F1E25] rounded-xl p-8 sm:p-10 space-y-6 shadow-sm">
              {/* Receipt Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#E5E0D5] pb-6">
                <div className="space-y-2">
                  <Image
                    src="/images/logo-green-yellow.png"
                    alt={FOUNDATION_INFO.name}
                    width={150}
                    height={54}
                    className="object-contain"
                  />
                  <h1 className="font-editorial text-xl font-bold text-[#0F1E25]">
                    {FOUNDATION_INFO.name}
                  </h1>
                  <p className="text-xs text-[#4A5960] max-w-md">
                    {FOUNDATION_INFO.address.full}
                  </p>
                </div>

                <div className="text-left sm:text-right space-y-1 text-xs font-mono">
                  <span className="inline-flex items-center gap-1 bg-[#155E56] text-white px-3 py-1 rounded font-sans font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#E5A913]" />
                    OFFICIAL 80G RECEIPT
                  </span>
                  <p className="pt-2 font-bold text-sm text-[#0F1E25]">
                    {donation.receiptNumber || "PENDING"}
                  </p>
                  <p className="text-[#4A5960]">
                    Date:{" "}
                    {new Intl.DateTimeFormat("en-IN", {
                      dateStyle: "long",
                    }).format(new Date(donation.paidAt || donation.createdAt || Date.now()))}
                  </p>
                </div>
              </div>

              {/* Statutory Numbers */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#FAF9F5] border border-[#E5E0D5] rounded-lg p-3.5 text-[11px] font-mono">
                <div>
                  <span className="text-[#4A5960] block">Foundation PAN</span>
                  <strong className="text-[#0F1E25]">{FOUNDATION_INFO.pan}</strong>
                </div>
                <div>
                  <span className="text-[#4A5960] block">80G URN</span>
                  <strong className="text-[#0F1E25]">{FOUNDATION_INFO.reg80G.urn}</strong>
                </div>
                <div>
                  <span className="text-[#4A5960] block">12A URN</span>
                  <strong className="text-[#0F1E25]">{FOUNDATION_INFO.reg12A.urn}</strong>
                </div>
                <div>
                  <span className="text-[#4A5960] block">CIN</span>
                  <strong className="text-[#0F1E25]">{FOUNDATION_INFO.cin}</strong>
                </div>
              </div>

              {/* Donor & Payment Table */}
              <div className="space-y-3">
                <h2 className="text-xs font-mono uppercase tracking-wider text-[#155E56] font-semibold">
                  Contribution Summary
                </h2>
                <div className="border border-[#E5E0D5] rounded-lg overflow-hidden">
                  <table className="w-full text-sm">
                    <tbody className="divide-y divide-[#E5E0D5]">
                      <tr>
                        <td className="px-4 py-3 bg-[#FAF9F5] font-medium w-44">
                          Donor Name
                        </td>
                        <td className="px-4 py-3 font-semibold">{donation.donorName}</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 bg-[#FAF9F5] font-medium">
                          Donor PAN
                        </td>
                        <td className="px-4 py-3 font-mono">
                          {donation.donorPan || "Not Provided"}
                        </td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 bg-[#FAF9F5] font-medium">
                          Email & Phone
                        </td>
                        <td className="px-4 py-3">
                          {donation.donorEmail} · {donation.donorPhone}
                        </td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 bg-[#FAF9F5] font-medium">
                          Program Supported
                        </td>
                        <td className="px-4 py-3">{donation.programTitle}</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 bg-[#FAF9F5] font-medium">
                          Transaction Ref
                        </td>
                        <td className="px-4 py-3 font-mono text-xs">
                          {donation.orderId}
                          {donation.cfPaymentId ? ` (CF: ${donation.cfPaymentId})` : ""}
                        </td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 bg-[#155E56]/10 font-bold text-[#155E56]">
                          Amount Received
                        </td>
                        <td className="px-4 py-3 bg-[#155E56]/10 font-editorial text-xl font-bold text-[#155E56]">
                          ₹{donation.amount.toLocaleString("en-IN")} (INR)
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Statutory Declaration */}
              <div className="pt-4 border-t border-[#E5E0D5] flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-xs text-[#4A5960]">
                <div className="space-y-1 max-w-lg">
                  <p className="font-semibold text-[#0F1E25] flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#155E56]" />
                    Section 80G(5) Tax Exemption Declaration
                  </p>
                  <p>
                    Certified that the above donation is eligible for deduction
                    under Section 80G(5) of the Income Tax Act, 1961 vide Form
                    10AC DIN {FOUNDATION_INFO.reg80G.din} valid from{" "}
                    {FOUNDATION_INFO.reg80G.validity}.
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-semibold text-[#0F1E25]">
                    Authorised Signatory
                  </p>
                  <p className="text-[11px]">{FOUNDATION_INFO.name}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
