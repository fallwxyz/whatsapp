import { NextResponse } from "next/server";
import { getEvents, storageMode } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const events = await getEvents();
  return NextResponse.json(
    {
      events,
      count: events.length,
      storage: storageMode,
      updatedAt: new Date().toISOString(),
    },
    { headers: { "Cache-Control": "no-store, max-age=0" } }
  );
}
