import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { connectDB } from "@/lib/mongodb";
import { Donation } from "@/models/Donation";
import { Program } from "@/models/Program";
import { send80GReceiptEmail } from "@/lib/email";

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-webhook-signature");
    const timestamp = req.headers.get("x-webhook-timestamp");
    const secretKey = process.env.CASHFREE_SECRET_KEY;

    if (secretKey && signature && timestamp) {
      const expected = crypto
        .createHmac("sha256", secretKey)
        .update(timestamp + rawBody)
        .digest("base64");

      if (expected !== signature) {
        return NextResponse.json({ error: "Invalid webhook signature" }, { status: 401 });
      }
    }

    const payload = JSON.parse(rawBody);
    const orderId = payload?.data?.order?.order_id;
    const paymentStatus = payload?.data?.payment?.payment_status;
    const cfPaymentId = payload?.data?.payment?.cf_payment_id;

    if (!orderId) {
      return NextResponse.json({ ok: true });
    }

    await connectDB();
    const donation = await Donation.findOne({ orderId });
    if (!donation) {
      return NextResponse.json({ ok: true });
    }

    if (paymentStatus === "SUCCESS" && donation.status !== "PAID") {
      const count = await Donation.countDocuments({ status: "PAID" });
      const receiptNumber = `MHHF/80G/2026-27/${String(count + 1).padStart(4, "0")}`;
      const paidAt = new Date();

      donation.status = "PAID";
      donation.cfPaymentId = cfPaymentId ? String(cfPaymentId) : undefined;
      donation.receiptNumber = receiptNumber;
      donation.paidAt = paidAt;

      const emailSent = await send80GReceiptEmail({
        donorName: donation.donorName,
        donorEmail: donation.donorEmail,
        donorPan: donation.donorPan,
        donorAddress: donation.donorAddress,
        amount: donation.amount,
        receiptNumber,
        orderId: donation.orderId,
        cfPaymentId: donation.cfPaymentId,
        programTitle: donation.programTitle,
        paidAt,
      });

      if (emailSent) donation.receiptSentAt = new Date();
      await donation.save();

      if (donation.programId) {
        await Program.findByIdAndUpdate(donation.programId, {
          $inc: { raisedAmount: donation.amount },
        }).catch(() => null);
      }
    } else if (paymentStatus === "FAILED" && donation.status === "PENDING") {
      donation.status = "FAILED";
      await donation.save();
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[Cashfree Webhook]", err);
    return NextResponse.json({ error: "Webhook error" }, { status: 500 });
  }
}
