import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FUMWA — WhatsApp API",
  description: "Kirim pesan, OTP, dan invoice via WhatsApp API dengan mudah dan gratis.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
