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
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    console.info(
      `[80G Email] SMTP not configured. Receipt ${data.receiptNumber} generated for ${data.donorEmail} (₹${data.amount}).`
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

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const receiptUrl = `${appUrl}/donate/receipt/${data.orderId}`;
    const formattedDate = new Intl.DateTimeFormat("en-IN", {
      dateStyle: "long",
    }).format(data.paidAt);

    await transporter.sendMail({
      from: process.env.SMTP_FROM || `"${FOUNDATION_INFO.name}" <${user}>`,
      to: data.donorEmail,
      subject: `Official 80G Tax-Exemption Receipt (${data.receiptNumber}) — ${FOUNDATION_INFO.name}`,
      html: `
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
      `,
    });

    return true;
  } catch (err) {
    console.error("[80G Email] Failed to send email:", err);
    return false;
  }
}
