export type WebhookRecord = {
  /** ID unik hasil generate server (bukan selalu sama dengan payload.id) */
  id: string;
  /** Nilai field `event` dari payload */
  event: string;
  /** Nilai `created_at` dari payload, kalau ada */
  eventCreatedAt?: string;
  /** Waktu saat server menerima webhook */
  receivedAt: string;
  /** Status signature: valid, invalid, atau tidak dikonfigurasi */
  signature: "valid" | "invalid" | "not_configured";
  /** Payload lengkap apa adanya (event + data + field lain) */
  payload: Record<string, unknown>;
  /** Informasi request tambahan */
  meta: {
    method: string;
    contentType: string | null;
    userAgent: string | null;
    clientIp: string | null;
  };
};

export type WebhookResultResponse = {
  events: WebhookRecord[];
  count: number;
  storage: "upstash" | "memory";
  updatedAt: string;
};
