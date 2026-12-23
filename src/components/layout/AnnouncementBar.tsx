import Link from "next/link";
import { PackageCheck, RotateCcw, Truck } from "lucide-react";
import { siteConfig } from "@/config/site";

const icons = { truck: Truck, box: PackageCheck, return: RotateCcw };

/**
 * The strip above the header. Wide screens show every message side by side;
 * phones show the first one.
 */
export function AnnouncementBar() {
  return (
    <aside aria-label="Store information" className="announce text-[0.8rem] font-medium text-white/80">
      <ul className="wrap flex min-h-9 items-center justify-center md:justify-between">
        {siteConfig.announcements.map((item) => {
          const Icon = icons[item.icon];
          return (
            <li key={item.text} className="flex items-center gap-2.5 py-1.5 max-md:not-first:hidden">
              <Icon aria-hidden className="text-silver size-3.5 shrink-0" />
              {item.href ? (
                <Link href={item.href} className="underline-offset-4 hover:underline">
                  {item.text}
                </Link>
              ) : (
                <span>{item.text}</span>
              )}
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
