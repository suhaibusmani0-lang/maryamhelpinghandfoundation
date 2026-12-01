import mongoose, { Schema, Document, Model } from "mongoose";

export interface IDonation extends Document {
  orderId: string;
  cashfreeOrderId?: string;
  paymentSessionId?: string;
  cfPaymentId?: string;
  donorName: string;
  donorEmail: string;
  donorPhone: string;
  donorPan?: string;
  donorAddress?: string;
  amount: number;
  currency: string;
  programId?: string;
  programTitle: string;
  frequency: "one-time" | "monthly";
  status: "PENDING" | "PAID" | "FAILED";
  paymentMode: "cashfree" | "sandbox-demo";
  receiptNumber?: string;
  receiptSentAt?: Date;
  paidAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const DonationSchema = new Schema<IDonation>(
  {
    orderId: { type: String, required: true, unique: true, index: true },
    cashfreeOrderId: { type: String },
    paymentSessionId: { type: String },
    cfPaymentId: { type: String },
    donorName: { type: String, required: true, trim: true },
    donorEmail: { type: String, required: true, trim: true, lowercase: true },
    donorPhone: { type: String, required: true, trim: true },
    donorPan: { type: String, trim: true, uppercase: true },
    donorAddress: { type: String, trim: true },
    amount: { type: Number, required: true, min: 1 },
    currency: { type: String, default: "INR" },
    programId: { type: String },
    programTitle: { type: String, default: "General Charitable Fund" },
    frequency: { type: String, enum: ["one-time", "monthly"], default: "one-time" },
    status: {
      type: String,
      enum: ["PENDING", "PAID", "FAILED"],
      default: "PENDING",
    },
    paymentMode: {
      type: String,
      enum: ["cashfree", "sandbox-demo"],
      default: "cashfree",
    },
    receiptNumber: { type: String, unique: true, sparse: true },
    receiptSentAt: { type: Date },
    paidAt: { type: Date },
  },
  { timestamps: true }
);

export const Donation: Model<IDonation> =
  mongoose.models.Donation || mongoose.model<IDonation>("Donation", DonationSchema);
