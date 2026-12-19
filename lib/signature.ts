import { createHmac, timingSafeEqual } from "node:crypto";

export type SignatureCheck = {
  valid: boolean;
  mode: "valid" | "invalid" | "not_configured";
  detail: string;
};

const ALGORITHMS = ["sha256", "sha512", "md5", "sha1"] as const;

/**
 * Verifikasi header X-Webhook-Signature.
 * Mendukung:
 *  - hex murni:           26b2...a94f
 *  - prefix umum:         sha256=26b2..., v1=26b2...
 *  - format Stripe-like:  t=1754941303,v1=26b2...  (HMAC dari `${t}.${body}`)
 */
export function verifySignature(
  rawBody: string,
  header: string | null,
  secret: string | undefined
): SignatureCheck {
  if (!secret) {
    return {
      valid: true,
      mode: "not_configured",
      detail: "WEBHOOK_SECRET belum diisi — verifikasi dilewati",
    };
  }
  if (!header) {
    return { valid: false, mode: "invalid", detail: "Header signature tidak ada" };
  }

  const algorithm = (
    ALGORITHMS.includes(process.env.WEBHOOK_SIGNATURE_ALGORITHM as never)
      ? process.env.WEBHOOK_SIGNATURE_ALGORITHM
      : "sha256"
  ) as (typeof ALGORITHMS)[number];

  let signedContent = rawBody;
  let hex = header.trim();

  const stripeTime = hex.match(/(?:^|,)t=([^,]+)/);
  const stripeV1 = hex.match(/(?:^|,)v1=([^,]+)/);
  if (stripeTime && stripeV1) {
    signedContent = `${stripeTime[1]}.${rawBody}`;
    hex = stripeV1[1];
  } else {
    hex = hex.replace(/^(sha256|sha512|sha1|md5|v1)=/i, "");
  }

  hex = hex.replace(/^0x/i, "").trim();
  if (!/^[a-f0-9]+$/i.test(hex)) {
    return { valid: false, mode: "invalid", detail: "Format signature bukan hex" };
  }

  const expected = createHmac(algorithm, secret).update(signedContent).digest("hex");
  if (hex.length !== expected.length) {
    return { valid: false, mode: "invalid", detail: "Panjang signature tidak sesuai" };
  }

  const a = Buffer.from(hex.toLowerCase(), "utf8");
  const b = Buffer.from(expected, "utf8");
  const valid = timingSafeEqual(a, b);

  return {
    valid,
    mode: valid ? "valid" : "invalid",
    detail: valid ? `Signature terverifikasi (${algorithm})` : "Signature tidak cocok",
  };
}
