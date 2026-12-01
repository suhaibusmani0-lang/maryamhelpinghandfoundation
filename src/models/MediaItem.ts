import mongoose, { Schema, Document, Model } from "mongoose";

export interface IMediaItem extends Document {
  title: string;
  caption?: string;
  category:
    | "Education & Literacy"
    | "Vocational Training"
    | "Ration & Relief"
    | "Medical Aid"
    | "Women Empowerment"
    | "Community Events";
  mediaType: "image" | "video";
  cloudinaryUrl: string;
  publicId: string;
  location?: string;
  programSlug?: string;
  createdAt: Date;
  updatedAt: Date;
}

const MediaItemSchema = new Schema<IMediaItem>(
  {
    title: { type: String, required: true, trim: true },
    caption: { type: String, trim: true },
    category: {
      type: String,
      required: true,
      enum: [
        "Education & Literacy",
        "Vocational Training",
        "Ration & Relief",
        "Medical Aid",
        "Women Empowerment",
        "Community Events",
      ],
      default: "Community Events",
    },
    mediaType: { type: String, enum: ["image", "video"], required: true },
    cloudinaryUrl: { type: String, required: true },
    publicId: { type: String, required: true },
    location: { type: String, default: "Old Mustafabad, East Delhi" },
    programSlug: { type: String },
  },
  { timestamps: true }
);

export const MediaItem: Model<IMediaItem> =
  mongoose.models.MediaItem || mongoose.model<IMediaItem>("MediaItem", MediaItemSchema);
