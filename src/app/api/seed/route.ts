import { NextResponse } from "next/server";
import { seedDatabase } from "@/db/seed";
import { timingSafeEqual } from "@/lib/auth";
import { isAuthenticated } from "@/lib/guard";
import { serverError, unauthorized } from "@/lib/http";

export const dynamic = "force-dynamic";

async function isAuthorized(request: Request): Promise<boolean> {
  if (await isAuthenticated()) return true;
  const expected = process.env.SEED_TOKEN;
  if (!expected) return false;
  const provided = request.headers.get("x-seed-token");
  return Boolean(provided) && timingSafeEqual(provided as string, expected);
}

// POST only: a GET handler would let a browser (or a crawler, or link
// prefetching) trigger seeding just by loading the URL.
export async function POST(request: Request) {
  try {
    if (!(await isAuthorized(request))) {
      return unauthorized();
    }
    const result = await seedDatabase();
    return NextResponse.json(result);
  } catch (error: unknown) {
    return serverError("POST /api/seed", error);
  }
}
