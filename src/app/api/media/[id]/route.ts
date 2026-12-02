import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { MediaItem } from "@/models/MediaItem";
import { getAdminSession } from "@/lib/auth";
import { destroyFromCloudinary, isCloudinaryConfigured } from "@/lib/cloudinary";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  try {
    await connectDB();
    const updates = await req.json();
    const updated = await MediaItem.findByIdAndUpdate(id, updates, { new: true });
    if (!updated) {
      return NextResponse.json({ error: "Media not found" }, { status: 404 });
    }
    return NextResponse.json({ item: updated });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 400 });
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  try {
    await connectDB();
    const item = await MediaItem.findById(id);
    if (!item) {
      return NextResponse.json({ error: "Media not found" }, { status: 404 });
    }

    if (
      isCloudinaryConfigured() &&
      item.publicId &&
      !item.publicId.startsWith("seed/")
    ) {
      await destroyFromCloudinary(
        item.publicId,
        item.mediaType === "video" ? "video" : "image"
      ).catch((e) => console.warn("[Cloudinary destroy]", e));
    }

    await MediaItem.findByIdAndDelete(id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
