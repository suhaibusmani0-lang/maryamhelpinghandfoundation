import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Donation } from "@/models/Donation";
import { Program } from "@/models/Program";
import { send80GReceiptEmail } from "@/lib/email";

function getCashfreeBaseUrl() {
  return process.env.CASHFREE_ENV === "PRODUCTION"
    ? "https://api.cashfree.com/pg"
    : "https://sandbox.cashfree.com/pg";
}

async function generateReceiptNumber(): Promise<string> {
  const count = await Donation.countDocuments({ status: "PAID" });
  const seq = String(count + 1).padStart(4, "0");
  return `MHHF/80G/2026-27/${seq}`;
}

export async function POST(req: NextRequest) {
  try {
    const { orderId, demoConfirm } = await req.json();
    if (!orderId) {
      return NextResponse.json({ error: "orderId is required" }, { status: 400 });
    }

    const appId = process.env.CASHFREE_APP_ID;
    const secretKey = process.env.CASHFREE_SECRET_KEY;
    const hasCashfree = Boolean(appId && secretKey);

    let isPaid = false;
    let isFailed = false;
    let cfPaymentId: string | undefined;

    if (hasCashfree && !demoConfirm) {
      const orderRes = await fetch(`${getCashfreeBaseUrl()}/orders/${orderId}`, {
        headers: {
          "x-client-id": appId!,
          "x-client-secret": secretKey!,
          "x-api-version": "2023-08-01",
        },
      });
      const orderData = await orderRes.json();
      if (orderRes.ok && orderData.order_status === "PAID") {
        isPaid = true;
        const payRes = await fetch(`${getCashfreeBaseUrl()}/orders/${orderId}/payments`, {
          headers: {
            "x-client-id": appId!,
            "x-client-secret": secretKey!,
            "x-api-version": "2023-08-01",
          },
        });
        const payments = await payRes.json();
        if (Array.isArray(payments) && payments[0]?.cf_payment_id) {
          cfPaymentId = String(payments[0].cf_payment_id);
        }
      } else if (
        orderRes.ok &&
        ["EXPIRED", "TERMINATED", "CANCELLED"].includes(orderData.order_status)
      ) {
        isFailed = true;
      } else if (orderRes.ok) {
        const payRes = await fetch(`${getCashfreeBaseUrl()}/orders/${orderId}/payments`, {
          headers: {
            "x-client-id": appId!,
            "x-client-secret": secretKey!,
            "x-api-version": "2023-08-01",
          },
        });
        const payments = await payRes.json();
        if (
          Array.isArray(payments) &&
          payments.length > 0 &&
          ["FAILED", "USER_DROPPED", "CANCELLED"].includes(payments[0]?.payment_status)
        ) {
          isFailed = true;
        }
      }
    } else if (demoConfirm) {
      isPaid = true;
      cfPaymentId = `DEMO_CF_${Date.now()}`;
    }

    try {
      await connectDB();
      const donation = await Donation.findOne({ orderId });
      if (!donation) {
        return NextResponse.json({ error: "Donation record not found" }, { status: 404 });
      }

      if (donation.status === "PAID") {
        return NextResponse.json({ donation, alreadyVerified: true });
      }

      if (!isPaid) {
        if (isFailed && donation.status === "PENDING") {
          donation.status = "FAILED";
          await donation.save();
        }
        return NextResponse.json(
          {
            status: donation.status,
            message:
              donation.status === "FAILED"
                ? "Payment failed or was cancelled."
                : "Payment not completed yet.",
          },
          { status: 200 }
        );
      }

      const receiptNumber = await generateReceiptNumber();
      const paidAt = new Date();

      donation.status = "PAID";
      donation.cfPaymentId = cfPaymentId;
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
        cfPaymentId,
        programTitle: donation.programTitle,
        paidAt,
      });

      if (emailSent) {
        donation.receiptSentAt = new Date();
      }
      await donation.save();

      if (donation.programId) {
        await Program.findByIdAndUpdate(donation.programId, {
          $inc: { raisedAmount: donation.amount },
        }).catch(() => null);
      }

      return NextResponse.json({ donation, emailSent });
    } catch (dbErr) {
      console.warn("[Donations Verify] MongoDB unavailable:", (dbErr as Error).message);
      if (isPaid) {
        return NextResponse.json({
          donation: {
            orderId,
            status: "PAID",
            receiptNumber: `MHHF/80G/2026-27/DEMO`,
            cfPaymentId,
            paidAt: new Date().toISOString(),
          },
          fallback: true,
        });
      }
      return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
    }
  } catch (err) {
    console.error("[Donations Verify]", err);
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
