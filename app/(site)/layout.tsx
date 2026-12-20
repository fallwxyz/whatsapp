import Script from "next/script";
import "./styles/main.css";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Script src="/assets/scripts/main.js" strategy="afterInteractive" />
      <Script src="/assets/scripts/docs.js" strategy="afterInteractive" />
      {children}
    </>
  );
}
