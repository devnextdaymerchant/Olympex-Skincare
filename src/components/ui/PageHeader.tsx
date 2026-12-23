import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";

interface PageHeaderProps {
  /** Current page name, used in the breadcrumb. */
  crumb: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}

/** The black band at the top of every inner page: breadcrumb, title, short introduction. */
export function PageHeader({ crumb, title, intro, children }: PageHeaderProps) {
  return (
    <div className="panel on-dark bg-onyx relative isolate text-white">
      {/* eslint-disable-next-line @next/next/no-img-element -- decorative SVG */}
      <img
        src="/images/brand/olympex-mark.svg"
        alt=""
        className="pointer-events-none absolute top-1/2 right-[calc(var(--edge)-2rem)] -z-10 hidden h-[190%] w-auto -translate-y-1/2 opacity-[0.05] md:block"
      />
      <Container className="py-9 sm:py-12 lg:py-14">
        <Breadcrumbs tone="light" items={[{ label: "Home", href: "/" }, { label: crumb }]} />
        <h1 className="mega mt-5 max-w-[18ch]">{title}</h1>
        {intro && <p className="mt-4 max-w-xl leading-relaxed text-white/70 sm:text-lg">{intro}</p>}
        {children}
      </Container>
    </div>
  );
}
