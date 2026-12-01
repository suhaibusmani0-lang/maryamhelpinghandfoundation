import mongoose, { Schema, Document, Model } from "mongoose";

export interface ITransparencyDoc extends Document {
  title: string;
  docType:
    | "Annual Audit Report"
    | "Annual Impact Report"
    | "12A Registration"
    | "80G Approval"
    | "CSR-1 Certificate"
    | "Certificate of Incorporation"
    | "NGO Darpan Profile";
  financialYear: string;
  registrationNumber?: string;
  fileUrl: string;
  publicId?: string;
  description: string;
  publishedDate: string;
  createdAt: Date;
  updatedAt: Date;
}

const TransparencyDocSchema = new Schema<ITransparencyDoc>(
  {
    title: { type: String, required: true, trim: true },
    docType: {
      type: String,
      required: true,
      enum: [
        "Annual Audit Report",
        "Annual Impact Report",
        "12A Registration",
        "80G Approval",
        "CSR-1 Certificate",
        "Certificate of Incorporation",
        "NGO Darpan Profile",
      ],
    },
    financialYear: { type: String, required: true },
    registrationNumber: { type: String },
    fileUrl: { type: String, required: true },
    publicId: { type: String },
    description: { type: String, required: true },
    publishedDate: { type: String, required: true },
  },
  { timestamps: true }
);

export const TransparencyDoc: Model<ITransparencyDoc> =
  mongoose.models.TransparencyDoc ||
  mongoose.model<ITransparencyDoc>("TransparencyDoc", TransparencyDocSchema);
