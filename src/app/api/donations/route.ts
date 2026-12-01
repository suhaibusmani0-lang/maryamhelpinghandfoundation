import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Donation } from "@/models/Donation";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();
    const donations = await Donation.find({}).sort({ createdAt: -1 }).lean();
    const totalPaid = donations
      .filter((d) => d.status === "PAID")
      .reduce((sum, d) => sum + d.amount, 0);

    return NextResponse.json({
      donations,
      stats: {
        totalPaid,
        paidCount: donations.filter((d) => d.status === "PAID").length,
        pendingCount: donations.filter((d) => d.status === "PENDING").length,
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message, donations: [], stats: { totalPaid: 0, paidCount: 0, pendingCount: 0 } },
      { status: 500 }
    );
  }
}
