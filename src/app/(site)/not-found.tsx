import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="bg-mist flex-1">
      <div className="wrap py-24 sm:py-32">
        <h1 className="mega max-w-[16ch]">This page isn&rsquo;t on the shelf</h1>
        <p className="lede mt-6">
          It may have moved, or the address has a typo. The products are right where you left them.
        </p>
        <div className="mt-9 flex flex-wrap gap-2.5">
          <ButtonLink href="/shop">
            Shop skincare
          </ButtonLink>
          <ButtonLink href="/" variant="secondary">
            Back to home
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
