import { NextResponse } from "next/server";
import { db } from "@/db";
import { media } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { isAuthenticated } from "@/lib/guard";
import { badRequest, serverError, unauthorized } from "@/lib/http";
import { toMediaView } from "@/lib/view";
import {
  ALLOWED_IMAGE_TYPES,
  MAX_UPLOAD_BYTES,
  deleteMediaFile,
  isStorageConfigured,
  uploadMedia,
} from "@/lib/storage";

export const dynamic = "force-dynamic";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function GET() {
  try {
    if (!(await isAuthenticated())) {
      return unauthorized();
    }

    const list = await db
      .select()
      .from(media)
      .orderBy(desc(media.createdAt))
      .limit(200);

    return NextResponse.json({
      configured: isStorageConfigured(),
      items: list.map(toMediaView),
    });
  } catch (error: unknown) {
    return serverError("GET /api/media", error);
  }
}

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return unauthorized();
  }

  if (!isStorageConfigured()) {
    return badRequest(
      "Image upload is not configured. Add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to the environment.",
    );
  }

  let url: string;
  let displayName: string;
  try {
    const form = await request.formData();
    const file = form.get("file");

    if (!(file instanceof File) || file.size === 0) {
      return badRequest("Choose an image file to upload");
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      return badRequest(`Images must be smaller than ${Math.round(MAX_UPLOAD_BYTES / (1024 * 1024))}MB`);
    }
    if (!ALLOWED_IMAGE_TYPES[file.type]) {
      return badRequest("Only JPG, PNG, WEBP, GIF, or AVIF images are allowed");
    }

    url = await uploadMedia(await file.arrayBuffer(), file.type, file.name);
    displayName = file.name.slice(0, 200) || "Untitled image";
  } catch (error: unknown) {
    console.error("POST /api/media (upload)", error);
    return badRequest(error instanceof Error ? error.message : "Upload failed");
  }

  try {
    const [saved] = await db
      .insert(media)
      .values({ url, name: displayName })
      .returning();

    return NextResponse.json(toMediaView(saved), { status: 201 });
  } catch (error: unknown) {
    return serverError("POST /api/media", error);
  }
}

export async function DELETE(request: Request) {
  try {
    if (!(await isAuthenticated())) {
      return unauthorized();
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id || !UUID_PATTERN.test(id)) {
      return badRequest("Media id is required");
    }

    const [record] = await db.select().from(media).where(eq(media.id, id)).limit(1);
    if (!record) {
      return badRequest("Image not found");
    }

    await deleteMediaFile(record.url);
    await db.delete(media).where(eq(media.id, id));

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    return serverError("DELETE /api/media", error);
  }
}
