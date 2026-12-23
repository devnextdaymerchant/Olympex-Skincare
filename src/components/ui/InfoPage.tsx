import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";

export interface InfoSection {
  heading: string;
  body: ReactNode[];
}

interface InfoPageProps {
  crumb: string;
  title: ReactNode;
  intro: string;
  sections: InfoSection[];
  /** e.g. "Last updated December 2026". */
  updated?: string;
  children?: ReactNode;
}

/** Calm, readable long-form layout for policy and support pages. */
export function InfoPage({ crumb, title, intro, sections, updated, children }: InfoPageProps) {
  return (
    <>
      <PageHeader crumb={crumb} title={title} intro={intro} />
      <div className="bg-white">
        <Container className="py-10 sm:py-14">
          {updated && <p className="text-muted text-sm font-semibold">{updated}</p>}
          <div className="divide-line mt-2 divide-y">
            {sections.map((section) => (
              <section key={section.heading} className="grid gap-4 py-8 lg:grid-cols-12 lg:gap-8">
                <h2 className="text-lg lg:col-span-4">{section.heading}</h2>
                <div className="text-muted max-w-[68ch] space-y-4 leading-relaxed lg:col-span-8">
                  {section.body.map((paragraph, j) => (
                    <p key={j}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
          {children}
        </Container>
      </div>
    </>
  );
}
