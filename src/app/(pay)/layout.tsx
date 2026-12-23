import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { fontVariables } from "@/app/fonts";
import "../globals.css";

// A root layout of its own: /pay is a checkout page that must never carry the shop's header,
// footer, announcement bar, tab bar or cart drawer, so it doesn't share a root layout with the
// rest of the site (see docs/CARD-PAYMENTS.md). Same fonts as the main site, so text still
// matches; everything else (nav, cart, outbound links) is deliberately absent.
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  robots: { index: false, follow: false },
};

export default function PayRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables} data-scroll-behavior="smooth">
      <body className="flex min-h-svh flex-col">{children}</body>
    </html>
  );
}
