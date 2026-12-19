// Hitung HMAC atas byte mentah sebuah file payload.
// Pakai: node scripts/sign.mjs <secret> <file.json> [sha256|sha512|md5|sha1]
import { createHmac } from "node:crypto";
import { readFileSync } from "node:fs";

const [secret, file, algorithm = "sha256"] = process.argv.slice(2);

if (!secret || !file) {
  console.error("Pakai: node scripts/sign.mjs <secret> <file.json> [algoritma]");
  process.exit(1);
}

const signature = createHmac(algorithm, secret)
  .update(readFileSync(file))
  .digest("hex");

console.log(signature);
