// Handles any URL that matches no route at all. Required once the app has more than one root
// layout (the main site and /pay each have their own) — there's no single layout left to
// compose a whole-app 404 from, so this one bypasses layouts entirely and builds its own
// <html>/<body>. A real not-found() call inside a route (e.g. a missing product) still uses
// that route's own not-found.tsx, which renders inside its layout as normal.
import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/config/site";
import { fontVariables } from "@/app/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: `Page not found | ${siteConfig.shortName}`,
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables} data-scroll-behavior="smooth">
      <body className="flex min-h-svh flex-col">
        <header className="border-line border-b bg-white">
          <div className="wrap flex h-(--header-h) items-center">
            <Link href="/">
              <Logo eager />
            </Link>
          </div>
        </header>
        <div className="bg-mist flex-1">
          <div className="wrap py-24 sm:py-32">
            <h1 className="mega max-w-[16ch]">This page isn&rsquo;t on the shelf</h1>
            <p className="lede mt-6">
              It may have moved, or the address has a typo. The products are right where you left them.
            </p>
            <div className="mt-9 flex flex-wrap gap-2.5">
              <ButtonLink href="/shop">Shop skincare</ButtonLink>
              <ButtonLink href="/" variant="secondary">
                Back to home
              </ButtonLink>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
