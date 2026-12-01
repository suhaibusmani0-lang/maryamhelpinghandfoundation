import mongoose, { Schema, Document, Model } from "mongoose";

export interface IInquiry extends Document {
  name: string;
  email: string;
  phone: string;
  type: "contact" | "volunteer" | "csr";
  subject: string;
  message: string;
  organization?: string;
  status: "new" | "reviewed" | "resolved";
  createdAt: Date;
  updatedAt: Date;
}

const InquirySchema = new Schema<IInquiry>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ["contact", "volunteer", "csr"],
      default: "contact",
    },
    subject: { type: String, required: true, trim: true },
    message: { type: String, required: true },
    organization: { type: String, trim: true },
    status: {
      type: String,
      enum: ["new", "reviewed", "resolved"],
      default: "new",
    },
  },
  { timestamps: true }
);

export const Inquiry: Model<IInquiry> =
  mongoose.models.Inquiry || mongoose.model<IInquiry>("Inquiry", InquirySchema);
