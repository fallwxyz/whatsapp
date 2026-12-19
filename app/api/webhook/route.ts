import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { verifySignature } from "@/lib/signature";
import { addEvent } from "@/lib/store";
import type { WebhookRecord } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const rawBody = await req.text();

  let payload: Record<string, unknown>;
  try {
    const parsed = JSON.parse(rawBody);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("Payload harus berupa objek JSON");
    }
    payload = parsed as Record<string, unknown>;
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: `JSON tidak valid: ${(error as Error).message}` },
      { status: 400 }
    );
  }

  const check = verifySignature(
    rawBody,
    req.headers.get("x-webhook-signature"),
    process.env.WEBHOOK_SECRET
  );

  if (!check.valid) {
    return NextResponse.json(
      { ok: false, error: check.detail },
      { status: 401 }
    );
  }

  const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const record: WebhookRecord = {
    id: randomUUID(),
    event: typeof payload.event === "string" ? payload.event : "UNKNOWN_EVENT",
    eventCreatedAt:
      typeof payload.created_at === "string" ? payload.created_at : undefined,
    receivedAt: new Date().toISOString(),
    signature: check.mode,
    payload,
    meta: {
      method: req.method,
      contentType: req.headers.get("content-type"),
      userAgent: req.headers.get("user-agent"),
      clientIp: forwarded || null,
    },
  };

  await addEvent(record);

  return NextResponse.json(
    {
      ok: true,
      id: record.id,
      event: record.event,
      receivedAt: record.receivedAt,
      signature: record.signature,
      detail: check.detail,
      viewUrl: "/webhook/result",
    },
    { status: 200 }
  );
}
