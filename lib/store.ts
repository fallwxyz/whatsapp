import type { WebhookRecord } from "./types";

declare global {
  // eslint-disable-next-line no-var
  var __webhookInbox: WebhookRecord[] | undefined;
}

const REDIS_URL = process.env.UPSTASH_REDIS_REST_URL?.replace(/\/$/, "");
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;
const REDIS_KEY = process.env.WEBHOOK_REDIS_KEY || "webhook:events";
const MAX_EVENTS = Number(process.env.WEBHOOK_MAX_EVENTS || 200);

export const storageMode: "upstash" | "memory" =
  REDIS_URL && REDIS_TOKEN ? "upstash" : "memory";

function memory(): WebhookRecord[] {
  if (!globalThis.__webhookInbox) globalThis.__webhookInbox = [];
  return globalThis.__webhookInbox;
}

type UpstashResult = { result?: unknown; error?: string };

async function upstash(
  commands: (string | number)[][]
): Promise<UpstashResult[]> {
  const response = await fetch(`${REDIS_URL}/pipeline`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${REDIS_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(commands),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Upstash HTTP ${response.status}: ${await response.text()}`);
  }
  return (await response.json()) as UpstashResult[];
}

export async function addEvent(record: WebhookRecord): Promise<void> {
  if (storageMode === "upstash") {
    try {
      await upstash([
        ["LPUSH", REDIS_KEY, JSON.stringify(record)],
        ["LTRIM", REDIS_KEY, 0, MAX_EVENTS - 1],
        ["EXPIRE", REDIS_KEY, 60 * 60 * 24 * 30],
      ]);
      return;
    } catch (error) {
      console.error("[webhook] Upstash gagal, pakai memory fallback:", error);
    }
  }

  const list = memory();
  list.unshift(record);
  if (list.length > MAX_EVENTS) list.length = MAX_EVENTS;
}

export async function getEvents(): Promise<WebhookRecord[]> {
  if (storageMode === "upstash") {
    try {
      const [result] = await upstash([["LRANGE", REDIS_KEY, 0, MAX_EVENTS - 1]]);
      const raw = result?.result;
      if (Array.isArray(raw)) {
        return raw
          .map((item) => {
            if (typeof item === "string") return JSON.parse(item) as WebhookRecord;
            return item as WebhookRecord;
          })
          .filter(Boolean);
      }
    } catch (error) {
      console.error("[webhook] Upstash gagal saat baca, pakai memory:", error);
    }
  }

  return [...memory()];
}
