import type { ReactNode } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  /** Id of the item that starts open. */
  defaultOpen?: string;
  /** Items sharing a name open one at a time (native exclusive accordion). */
  name?: string;
  className?: string;
}

/** Native <details> accordion: accessible, keyboard friendly, no client JavaScript. */
export function Accordion({ items, defaultOpen, name, className }: AccordionProps) {
  return (
    <div className={cn("flex flex-col gap-2.5", className)}>
      {items.map((item) => (
        <details
          key={item.id}
          name={name}
          open={item.id === defaultOpen}
          className="accordion group border-line rounded-card border bg-white px-5 sm:px-6"
        >
          <summary className="flex cursor-pointer items-center justify-between gap-5 py-4 text-base font-semibold">
            {item.title}
            <span className="group-open:bg-onyx bg-mist-deep grid size-8 shrink-0 place-items-center rounded-full transition-colors group-open:text-white">
              <Plus
                aria-hidden
                className="size-4 transition-transform duration-300 group-open:rotate-45"
                strokeWidth={2.2}
              />
            </span>
          </summary>
          <div className="text-muted max-w-[68ch] pb-5 leading-relaxed">{item.content}</div>
        </details>
      ))}
    </div>
  );
}
