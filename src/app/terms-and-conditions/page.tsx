import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FOUNDATION_INFO } from "@/lib/foundation";

export const metadata = {
  title: `Terms & Conditions | ${FOUNDATION_INFO.name}`,
  description: `Terms and Conditions governing website usage, online donations, and 80G tax receipts for ${FOUNDATION_INFO.name}.`,
};

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5]">
      <Navbar />

      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-[#E5E0D5] p-8 sm:p-12 space-y-8 shadow-xs">
          <div className="border-b border-[#E5E0D5] pb-6 space-y-2">
            <p className="text-xs font-mono uppercase tracking-wider text-[#155E56] font-semibold">
              Legal &amp; Compliance
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0F1E25]">
              Terms &amp; Conditions
            </h1>
            <p className="text-xs text-[#4A5960]">
              {FOUNDATION_INFO.name} (CIN: {FOUNDATION_INFO.cin}) · Last Updated: December 2026
            </p>
          </div>

          <div className="space-y-6 text-sm text-[#334155] leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0F1E25]">1. Acceptance of Terms</h2>
              <p>
                By accessing or using the website of <strong>{FOUNDATION_INFO.name}</strong> (a
                Section 8 Non-Profit Company registered under the Companies Act, 2013 with CIN{" "}
                <span className="font-mono">{FOUNDATION_INFO.cin}</span>), you agree to be bound by
                these Terms &amp; Conditions and all applicable laws of India.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0F1E25]">2. Donations &amp; Utilization</h2>
              <p>
                All voluntary contributions made through this portal are utilized strictly toward
                the charitable objectives of the Foundation, including education, healthcare,
                ration relief, vocational training, women empowerment, and youth welfare across our
                active working areas.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0F1E25]">
                3. 80G Tax-Exemption Receipts
              </h2>
              <p>
                Official Section 80G tax-exemption receipts (URN:{" "}
                <span className="font-mono">{FOUNDATION_INFO.reg80G.urn}</span>) are issued{" "}
                <strong>only upon successful verification</strong> of a completed payment
                transaction. Pending, failed, or cancelled transactions do not qualify for 80G
                receipt issuance. Donors must provide accurate PAN details where required under
                Income Tax rules.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0F1E25]">
                4. Refund &amp; Cancellation Policy
              </h2>
              <p>
                Donations made to {FOUNDATION_INFO.name} are generally non-refundable as they are
                allocated directly to ongoing charitable programs. However, if a duplicate
                transaction or technical error occurs during payment, please contact us within 7
                working days at{" "}
                <a
                  href={`mailto:${FOUNDATION_INFO.contact.email}`}
                  className="text-[#155E56] font-semibold hover:underline"
                >
                  {FOUNDATION_INFO.contact.email}
                </a>{" "}
                with your Order ID and payment reference for review.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0F1E25]">5. Intellectual Property</h2>
              <p>
                All logos, photographs, reports, and written content on this website belong to{" "}
                {FOUNDATION_INFO.name} and may not be reproduced or redistributed for commercial
                purposes without prior written permission.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0F1E25]">6. Governing Law &amp; Contact</h2>
              <p>
                These Terms are governed by the laws of India, with jurisdiction in New Delhi. For
                any queries, write to us at{" "}
                <a
                  href={`mailto:${FOUNDATION_INFO.contact.email}`}
                  className="text-[#155E56] font-semibold hover:underline"
                >
                  {FOUNDATION_INFO.contact.email}
                </a>{" "}
                or call {FOUNDATION_INFO.contact.phone}.
              </p>
              <p className="text-xs text-[#64748B]">
                Registered Office: {FOUNDATION_INFO.address.full}
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
