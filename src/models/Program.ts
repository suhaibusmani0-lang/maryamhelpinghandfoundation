import mongoose, { Schema, Document, Model } from "mongoose";

export interface IProgram extends Document {
  title: string;
  slug: string;
  category:
    | "Education & Literacy"
    | "Vocational Training"
    | "Ration & Relief"
    | "Medical Aid"
    | "Women Empowerment"
    | "Youth & Sports";
  summary: string;
  description: string;
  location: string;
  beneficiariesCount: number;
  targetAmount: number;
  raisedAmount: number;
  coverImage: string;
  galleryMedia: {
    url: string;
    type: "image" | "video";
    caption?: string;
    publicId?: string;
  }[];
  status: "active" | "completed" | "upcoming";
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProgramSchema = new Schema<IProgram>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: [
        "Education & Literacy",
        "Vocational Training",
        "Ration & Relief",
        "Medical Aid",
        "Women Empowerment",
        "Youth & Sports",
      ],
    },
    summary: { type: String, required: true },
    description: { type: String, required: true },
    location: { type: String, required: true, default: "East Delhi" },
    beneficiariesCount: { type: Number, default: 0 },
    targetAmount: { type: Number, required: true, default: 500000 },
    raisedAmount: { type: Number, default: 0 },
    coverImage: { type: String, required: true },
    galleryMedia: [
      {
        url: { type: String, required: true },
        type: { type: String, enum: ["image", "video"], default: "image" },
        caption: { type: String },
        publicId: { type: String },
      },
    ],
    status: {
      type: String,
      enum: ["active", "completed", "upcoming"],
      default: "active",
    },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Program: Model<IProgram> =
  mongoose.models.Program || mongoose.model<IProgram>("Program", ProgramSchema);
