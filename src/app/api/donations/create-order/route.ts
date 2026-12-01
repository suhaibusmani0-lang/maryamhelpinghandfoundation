import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Donation } from "@/models/Donation";

function getCashfreeBaseUrl() {
  return process.env.CASHFREE_ENV === "PRODUCTION"
    ? "https://api.cashfree.com/pg"
    : "https://sandbox.cashfree.com/pg";
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      donorName,
      donorEmail,
      donorPhone,
      donorPan,
      donorAddress,
      amount,
      programId,
      programTitle,
      frequency,
    } = body;

    if (!donorName || !donorEmail || !donorPhone || !amount || Number(amount) < 10) {
      return NextResponse.json(
        { error: "Name, email, phone, and a valid amount (minimum ₹10) are required." },
        { status: 400 }
      );
    }

    const cleanPhone = String(donorPhone).replace(/\D/g, "").slice(-10);
    if (cleanPhone.length !== 10) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit Indian mobile number." },
        { status: 400 }
      );
    }

    const orderId = `MHHF_${Date.now()}_${Math.floor(1000 + Math.random() * 9000)}`;
    const numericAmount = Number(amount);
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    const appId = process.env.CASHFREE_APP_ID;
    const secretKey = process.env.CASHFREE_SECRET_KEY;
    const hasCashfree = Boolean(appId && secretKey);

    let paymentSessionId: string | undefined;
    let cashfreeOrderId: string | undefined;

    if (hasCashfree) {
      const cfRes = await fetch(`${getCashfreeBaseUrl()}/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-client-id": appId!,
          "x-client-secret": secretKey!,
          "x-api-version": "2023-08-01",
        },
        body: JSON.stringify({
          order_id: orderId,
          order_amount: numericAmount,
          order_currency: "INR",
          customer_details: {
            customer_id: `donor_${cleanPhone}`,
            customer_name: donorName,
            customer_email: donorEmail,
            customer_phone: cleanPhone,
          },
          order_meta: {
            return_url: `${appUrl}/donate/receipt/${orderId}?verify=true`,
            notify_url: `${appUrl}/api/donations/webhook`,
          },
          order_note: `Donation to ${programTitle || "Maryam Helping Hand Foundation"} (80G)`,
        }),
      });

      const cfData = await cfRes.json();
      if (!cfRes.ok) {
        console.error("[Cashfree Create Order Error]", cfData);
        return NextResponse.json(
          { error: cfData.message || "Cashfree order creation failed." },
          { status: 502 }
        );
      }

      paymentSessionId = cfData.payment_session_id;
      cashfreeOrderId = cfData.cf_order_id;
    }

    try {
      await connectDB();
      await Donation.create({
        orderId,
        cashfreeOrderId,
        paymentSessionId,
        donorName,
        donorEmail,
        donorPhone: cleanPhone,
        donorPan: donorPan ? String(donorPan).toUpperCase().trim() : undefined,
        donorAddress,
        amount: numericAmount,
        currency: "INR",
        programId: programId || undefined,
        programTitle: programTitle || "General Charitable Fund",
        frequency: frequency === "monthly" ? "monthly" : "one-time",
        status: "PENDING",
        paymentMode: hasCashfree ? "cashfree" : "sandbox-demo",
      });
    } catch (dbErr) {
      console.warn("[Donations Create] MongoDB unavailable:", (dbErr as Error).message);
    }

    return NextResponse.json({
      orderId,
      paymentSessionId,
      mode: hasCashfree ? "cashfree" : "sandbox-demo",
      env: process.env.CASHFREE_ENV === "PRODUCTION" ? "production" : "sandbox",
      amount: numericAmount,
    });
  } catch (err) {
    console.error("[Donations Create Order]", err);
    return NextResponse.json(
      { error: (err as Error).message || "Failed to initiate donation." },
      { status: 500 }
    );
  }
}
