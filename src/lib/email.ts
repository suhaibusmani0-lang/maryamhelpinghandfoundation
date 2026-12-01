import nodemailer from "nodemailer";
import { FOUNDATION_INFO } from "./foundation";

export interface ReceiptEmailData {
  donorName: string;
  donorEmail: string;
  donorPan?: string;
  donorAddress?: string;
  amount: number;
  receiptNumber: string;
  orderId: string;
  cfPaymentId?: string;
  programTitle: string;
  paidAt: Date;
}

export async function send80GReceiptEmail(data: ReceiptEmailData): Promise<boolean> {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const receiptUrl = `${appUrl}/donate/receipt/${data.orderId}`;
  const formattedDate = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "long",
  }).format(data.paidAt);

  const subject = `Official 80G Tax-Exemption Receipt (${data.receiptNumber}) — ${FOUNDATION_INFO.name}`;
  const html = `
    <div style="font-family: Georgia, serif; max-width: 640px; margin: 0 auto; padding: 32px; background: #FAF9F5; color: #0F1E25; border: 1px solid #E2DFD5;">
      <h2 style="color: #155E56; margin-top: 0;">${FOUNDATION_INFO.name}</h2>
      <p style="font-size: 13px; color: #526066; margin-top: -8px;">
        Section 8 Non-Profit Company | CIN: ${FOUNDATION_INFO.cin} | PAN: ${FOUNDATION_INFO.pan}
      </p>
      <hr style="border: none; border-top: 1px solid #E2DFD5; margin: 20px 0;" />
      <p>Dear <strong>${data.donorName}</strong>,</p>
      <p>Thank you for your generous contribution toward <strong>${data.programTitle}</strong>. Your donation qualifies for tax deduction under <strong>Section 80G(5)</strong> of the Income Tax Act, 1961.</p>
      <table style="width: 100%; border-collapse: collapse; margin: 24px 0; font-family: Arial, sans-serif; font-size: 14px;">
        <tr><td style="padding: 8px; border-bottom: 1px solid #E2DFD5;"><strong>Receipt Number</strong></td><td style="padding: 8px; border-bottom: 1px solid #E2DFD5;">${data.receiptNumber}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #E2DFD5;"><strong>Date of Donation</strong></td><td style="padding: 8px; border-bottom: 1px solid #E2DFD5;">${formattedDate}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #E2DFD5;"><strong>Amount Received</strong></td><td style="padding: 8px; border-bottom: 1px solid #E2DFD5;">INR ${data.amount.toLocaleString("en-IN")}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #E2DFD5;"><strong>Donor PAN</strong></td><td style="padding: 8px; border-bottom: 1px solid #E2DFD5;">${data.donorPan || "Not Provided"}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #E2DFD5;"><strong>80G Approval URN</strong></td><td style="padding: 8px; border-bottom: 1px solid #E2DFD5;">${FOUNDATION_INFO.reg80G.urn}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #E2DFD5;"><strong>12A Registration URN</strong></td><td style="padding: 8px; border-bottom: 1px solid #E2DFD5;">${FOUNDATION_INFO.reg12A.urn}</td></tr>
      </table>
      <p style="text-align: center; margin: 28px 0;">
        <a href="${receiptUrl}" style="background: #155E56; color: #FFFFFF; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-family: Arial, sans-serif; font-weight: bold;">
          View & Print Official 80G Receipt
        </a>
      </p>
      <p style="font-size: 12px; color: #526066;">
        Registered Office: ${FOUNDATION_INFO.address.full}<br/>
        NGO Darpan ID: ${FOUNDATION_INFO.darpanId} | CSR Reg: ${FOUNDATION_INFO.csrNumber}
      </p>
    </div>
  `;

  // 1. Resend HTTP API (works on Cloudflare Workers)
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    try {
      const from =
        process.env.SMTP_FROM ||
        `"${FOUNDATION_INFO.name}" <noreply@maryamhelpinghandfoundation.org>`;
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ from, to: [data.donorEmail], subject, html }),
      });
      if (!res.ok) {
        console.error("[80G Email Resend]", await res.text());
        return false;
      }
      return true;
    } catch (err) {
      console.error("[80G Email Resend] Failed:", err);
      return false;
    }
  }

  // 2. Brevo HTTP API (works on Cloudflare Workers, supports Gmail sender)
  const brevoKey = process.env.BREVO_API_KEY?.trim();
  if (brevoKey) {
    try {
      const senderEmail =
        process.env.SMTP_USER?.trim() || "maryamhelpinghandfoundation@gmail.com";
      const res = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          "api-key": brevoKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sender: { name: FOUNDATION_INFO.name, email: senderEmail },
          to: [{ email: data.donorEmail, name: data.donorName }],
          subject,
          htmlContent: html,
        }),
      });
      if (!res.ok) {
        console.error("[80G Email Brevo]", await res.text());
        return false;
      }
      return true;
    } catch (err) {
      console.error("[80G Email Brevo] Failed:", err);
      return false;
    }
  }

  // 3. Nodemailer SMTP fallback (for Node.js / local dev; blocked on Cloudflare Workers)
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    console.info(
      `[80G Email] Email not configured. Receipt ${data.receiptNumber} generated for ${data.donorEmail} (₹${data.amount}).`
    );
    return false;
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM || `"${FOUNDATION_INFO.name}" <${user}>`,
      to: data.donorEmail,
      subject,
      html,
    });

    return true;
  } catch (err) {
    console.error("[80G Email] Failed to send email:", err);
    return false;
  }
}
