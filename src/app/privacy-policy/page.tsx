import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FOUNDATION_INFO } from "@/lib/foundation";

export const metadata = {
  title: `Privacy Policy | ${FOUNDATION_INFO.name}`,
  description: `Privacy Policy explaining how ${FOUNDATION_INFO.name} collects, protects, and uses donor and visitor information.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5]">
      <Navbar />

      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-[#E5E0D5] p-8 sm:p-12 space-y-8 shadow-xs">
          <div className="border-b border-[#E5E0D5] pb-6 space-y-2">
            <p className="text-xs font-mono uppercase tracking-wider text-[#155E56] font-semibold">
              Data Protection &amp; Donor Trust
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0F1E25]">
              Privacy Policy
            </h1>
            <p className="text-xs text-[#4A5960]">
              {FOUNDATION_INFO.name} (PAN: {FOUNDATION_INFO.pan}) · Last Updated: December 2026
            </p>
          </div>

          <div className="space-y-6 text-sm text-[#334155] leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0F1E25]">1. Information We Collect</h2>
              <p>
                When you donate, volunteer, or submit an inquiry on our website,{" "}
                <strong>{FOUNDATION_INFO.name}</strong> may collect your name, email address, phone
                number, postal address, and PAN number (strictly for statutory Form 10BD / Section
                80G tax-exemption compliance).
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0F1E25]">2. Payment Security</h2>
              <p>
                Online donations are processed securely through PCI-DSS compliant payment gateways
                (Cashfree Payments). We do not store your credit/debit card numbers, CVV, or UPI
                PINs on our servers.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0F1E25]">3. How We Use Your Information</h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>To process donations and issue official Section 80G tax-exemption receipts.</li>
                <li>To fulfill statutory filings required by the Income Tax Department &amp; MCA.</li>
                <li>To respond to CSR partnership, volunteer, and general inquiries.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0F1E25]">
                4. Data Sharing &amp; Confidentiality
              </h2>
              <p>
                We never sell, rent, or trade donor personal information to third parties. Data is
                shared only with authorized payment processors and statutory government authorities
                when required by Indian law.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0F1E25]">5. Your Rights &amp; Contact</h2>
              <p>
                You may request correction or deletion of your non-statutory contact information by
                emailing{" "}
                <a
                  href={`mailto:${FOUNDATION_INFO.contact.email}`}
                  className="text-[#155E56] font-semibold hover:underline"
                >
                  {FOUNDATION_INFO.contact.email}
                </a>{" "}
                or calling {FOUNDATION_INFO.contact.phone}.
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
