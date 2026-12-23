import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** The whole range in one photograph, with the words beside it. */
export function RangeFeature({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("bg-mist rounded-panel grid overflow-hidden lg:grid-cols-12", className)}>
      <div className="relative aspect-[2400/1340] lg:order-2 lg:col-span-7 lg:aspect-auto lg:min-h-[30rem] xl:col-span-8 xl:min-h-[36rem]">
        <Image
          src="/images/brand/range-ledge.webp"
          alt="The Olympex Skincare range on a stone ledge in soft window light."
          fill
          quality={90}
          sizes="(min-width: 1024px) max(70vw, 1100px), 100vw"
          className="object-cover lg:object-[92%_60%]"
        />
      </div>
      <div className="flex flex-col items-start justify-center gap-7 p-7 sm:p-10 lg:order-1 lg:col-span-5 lg:p-12 xl:col-span-4">
        {children}
      </div>
    </div>
  );
}
