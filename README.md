# Webhook Inbox (WhatsApp)

Penerima webhook + halaman monitoring modern. Setiap webhook yang masuk disimpan lalu bisa dilihat langsung di **`/webhook/result`**.

- `POST /api/webhook` — menerima webhook (dengan verifikasi `X-Webhook-Signature`)
- `GET /api/webhook/result` — API baca event (dipakai halaman)
- `/webhook/result` — dashboard event + detail `event` dan `data`
- `/` — redirect ke `/webhook/result`

## Menjalankan lokal

```bash
npm install
cp .env.example .env.local   # PowerShell: Copy-Item .env.example .env.local
npm run dev
```

Buka http://localhost:3000/webhook/result

## Konfigurasi

| Variable | Wajib | Fungsi |
|---|---|---|
| `WEBHOOK_SECRET` | disarankan | Secret HMAC untuk verifikasi signature |
| `WEBHOOK_SIGNATURE_ALGORITHM` | tidak | `sha256` (default), `sha512`, `md5`, `sha1` |
| `WEBHOOK_SIGNATURE_FORMAT` | tidak | `auto` (default): hex, `sha256=...`, `v1=...`, atau `t=...,v1=...` |
| `UPSTASH_REDIS_REST_URL` | produksi | URL REST Upstash Redis |
| `UPSTASH_REDIS_REST_TOKEN` | produksi | Token REST Upstash Redis |
| `WEBHOOK_REDIS_KEY` | tidak | Nama key Redis, default `webhook:events` |
| `WEBHOOK_MAX_EVENTS` | tidak | Maks event disimpan, default `200` |

### Catatan penyimpanan

Tanpa Upstash, event disimpan di memory serverless. Itu cukup untuk mencoba, tapi **tidak persisten**: cold start / instance lain bisa membuat riwayat hilang atau berbeda. Untuk produksi, buat Redis gratis di [Upstash](https://upstash.com), lalu isi dua variable `UPSTASH_*` di Vercel. Tanpa dependency tambahan — REST dipanggil langsung dengan `fetch`.

## Deploy ke Vercel

### Opsi A — lewat GitHub (disarankan)

```bash
git init
git add .
git commit -m "Initial commit: webhook inbox"
git branch -M main
git remote add origin https://github.com/<USER>/<REPO>.git
git push -u origin main
```

Lalu:
1. Buka https://vercel.com/new → **Import** repository tersebut.
2. Framework terdeteksi sebagai **Next.js** — biarkan default.
3. Tambahkan Environment Variables (lihat tabel di atas), terutama `WEBHOOK_SECRET`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`.
4. Klik **Deploy**.
5. URL webhook: `https://<project>.vercel.app/api/webhook`
6. Halaman hasil: `https://<project>.vercel.app/webhook/result`

### Opsi B — Vercel CLI

```bash
npm i -g vercel
vercel login
vercel          # preview
vercel --prod   # produksi
```

Menambahkan env var via CLI:

```bash
vercel env add WEBHOOK_SECRET production
vercel env add UPSTASH_REDIS_REST_URL production
vercel env add UPSTASH_REDIS_REST_TOKEN production
```

Setelah env berubah, lakukan **Redeploy**.

## Kirim webhook uji coba

Hitung signature HMAC-SHA256 dari **raw body** (karakter per karakter, bukan JSON yang di-stringify ulang):

Simpan payload ke file dulu supaya byte-nya persis sama saat ditandatangani dan dikirim:

```bash
# payload.json berisi JSON mentah (tanpa BOM)
node scripts/sign.mjs rahasia payload.json sha256

curl -X POST https://<project>.vercel.app/api/webhook \
  -H "Content-Type: application/json" \
  -H "X-Webhook-Signature: <HASH_DARI_PERINTAH_ATAS>" \
  --data-binary @payload.json
```

Di **PowerShell**, jangan pakai `Invoke-RestMethod -Body <string>` untuk uji signature — Encoding default-nya bisa mengubah byte body. Pakai `curl.exe` + `--data-binary @file` seperti contoh di atas.

Respons sukses:

```json
{ "ok": true, "id": "...", "event": "SEND_MESSAGE_STATUS", "signature": "valid" }
```

Kalau `WEBHOOK_SECRET` tidak diisi, header signature tidak diverifikasi dan status di dashboard menjadi **Tanpa secret**.

## Bentuk payload

Payload apa pun diterima — field `event`, `created_at`, dan `data` hanya dipakai untuk tampilan. Field lain tetap tampil di tab **Payload lengkap**:

```json
{
  "id": "816332ca-b91a-469d-b4f6-9a17f440c05e",
  "event": "SEND_MESSAGE_STATUS",
  "created_at": "2025-08-11T23:41:43.889693+07:00",
  "data": {
    "whatsapp_message_id": "4da0cb47-9059-4074-ae64-8a1c659693a0",
    "status": "SUCCESS",
    "send_at": "2025-08-11T23:41:43+07:00",
    "message_type": "TEXT"
  }
}
```

## Keamanan

- Selalu isi `WEBHOOK_SECRET` di produksi dan sesuaikan `WEBHOOK_SIGNATURE_ALGORITHM`/format dengan penyedia webhook.
- Jangan expose secret ke browser — semua verifikasi terjadi di server.
- Query pencarian di dashboard murni client-side; tidak ada endpoint hapus event.
- Batas body request Serverless Vercel ±4.5 MB.
