import Link from "next/link";
import { cacheLife } from "next/cache";
import { SubscribeForm } from "@/components/layout/SubscribeForm";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/config/site";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const columns = [
  { title: "Shop", links: siteConfig.shopLinks },
  { title: "Company", links: siteConfig.companyLinks },
  { title: "Support", links: siteConfig.supportLinks },
  { title: "Legal", links: siteConfig.legalLinks },
];

/** The black band at the foot of every page. */
export function Footer() {
  return (
    <footer className="panel on-dark bg-onyx relative isolate text-white">
      {/* eslint-disable-next-line @next/next/no-img-element -- decorative SVG */}
      <img
        src="/images/brand/olympex-mark.svg"
        alt=""
        loading="lazy"
        className="pointer-events-none absolute -bottom-[18%] -left-[6%] -z-10 h-[95%] w-auto opacity-[0.035]"
      />
      <div className="wrap pt-14 sm:pt-20">
        <div className="grid gap-12 pb-14 lg:grid-cols-[1.1fr_2fr] lg:gap-20">
          <div className="grid content-start gap-7">
            <Link href="/" className="justify-self-start">
              <Logo variant="light" className="sm:h-11" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-white/65">
              {siteConfig.supportingLine}
              <br />
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="mt-2 inline-block py-1 text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
              >
                {siteConfig.supportEmail}
              </a>
            </p>
            <SubscribeForm />
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 content-start gap-x-6 gap-y-10 sm:grid-cols-4">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="font-sans text-sm font-semibold tracking-normal">{column.title}</h2>
                <ul className="mt-4 space-y-1 text-sm">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-block py-1 text-white/65 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {siteConfig.social.length > 0 && (
          <ul className="flex flex-wrap gap-x-6 pb-6 text-sm">
            {siteConfig.social.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-white/65 hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-col gap-2 border-t border-white/12 py-6 text-[0.8rem] leading-relaxed text-white/60 sm:flex-row sm:flex-wrap sm:justify-between sm:gap-x-8">
          <p>
            &copy; <CopyrightYear /> {siteConfig.name}. All rights reserved.
          </p>
          <p>Skincare information on this site is general and is not medical advice.</p>
        </div>
      </div>
    </footer>
  );
}
