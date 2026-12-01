import type { ReactNode } from "react";
import { LanguageSwitcher } from "@/components/language-switcher";
import { NavSelect } from "@/components/nav-select";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { site } from "@/lib/site";

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  className: "size-[18px]",
};

const chatIcon = (
  <svg {...iconProps}><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" /></svg>
);
const phoneIcon = (
  <svg {...iconProps}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const navLinks = [
  { key: "home" as const, href: (l: string) => `/${l}` },
  { key: "kiteSchool" as const, href: (l: string) => `/${l}/kite-school` },
  { key: "studios" as const, href: (l: string) => `/${l}/studios` },
  { key: "transport" as const, href: (l: string) => `/${l}/transport` },
  { key: "kiteSafari" as const, href: (l: string) => `/${l}/kite-safari` },
  { key: "rent" as const, href: (l: string) => `/${l}/rent` },
];

type Props = {
  lang: Locale;
  t: Dictionary;
  activePage: keyof Dictionary["nav"];
  children: ReactNode;
  jsonLd?: object;
};

export function PageShell({ lang, t, activePage, children, jsonLd }: Props) {
  return (
    <div className="min-h-screen bg-shell text-ink overflow-x-hidden">
      {/* ——— HEADER ——— */}
      <header className="sticky top-0 z-50 border-b border-ink/8 bg-shell/90 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          {/* Main row */}
          <div className="flex items-center gap-4 py-3">
            {/* Logo */}
            <a href={`/${lang}`} dir="ltr" className="flex flex-col leading-none shrink-0">
              <span className="font-display text-[1.4rem] font-semibold tracking-tight text-ink">
                Holidays<span className="text-bronze">AS</span>
              </span>
              <span className="hidden md:block text-[6px] font-medium uppercase tracking-[0.3em] text-ink/35">
                by {site.brand}
              </span>
            </a>

            {/* Desktop nav pills */}
            <nav className="hidden md:flex flex-1 items-center gap-1 overflow-x-auto scrollbar-none">
              {navLinks.map(({ key, href }) => (
                <a
                  key={key}
                  href={href(lang)}
                  className={[
                    "shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors",
                    activePage === key
                      ? "bg-ink text-shell"
                      : "text-ink/55 hover:text-ink hover:bg-ink/8",
                  ].join(" ")}
                >
                  {t.nav[key]}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3 ms-auto">
              <LanguageSwitcher current={lang} label={t.languageLabel} />
              <a
                href={site.whatsApp.link}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:grid size-9 place-items-center rounded-full bg-[#25D366] text-white transition-colors hover:bg-[#1EBE5B]"
                aria-label="WhatsApp"
              >
                {chatIcon}
              </a>
            </div>
          </div>

          {/* Mobile nav row — full-width select below main row */}
          <div className="flex md:hidden flex-col pb-2 gap-1">
            <NavSelect
              items={navLinks.map(({ key, href }) => ({
                label: t.nav[key],
                href: href(lang),
                active: activePage === key,
              }))}
            />
            <span className="text-left text-[6px] font-medium uppercase tracking-[0.3em] text-ink/35 pl-4">
              by {site.brand}
            </span>
          </div>
        </div>
      </header>

      {/* ——— PAGE CONTENT ——— */}
      <main>{children}</main>

      {/* ——— FOOTER ——— */}
      <footer className="bg-ink text-shell/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 text-xs md:flex-row md:px-10">
          <div className="flex flex-col items-center gap-1.5 md:flex-row md:gap-4">
            <span dir="ltr" className="font-display text-lg font-semibold text-shell">
              Holidays<span className="text-bronze">AS</span>
            </span>
            <span>{t.footerRights}</span>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-5">
            <a href={site.whatsApp.link} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-shell">
              WhatsApp
            </a>
            <a href={`tel:${site.phone.e164}`} dir="ltr" className="transition-colors hover:text-shell">
              {site.phone.display}
            </a>
            <a href={`mailto:${site.email.address}`} className="transition-colors hover:text-shell">
              {site.email.display}
            </a>
          </div>
        </div>
      </footer>

      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
    </div>
  );
}

/** Reusable CTA section shown at the bottom of every inner page */
export function PageCta({ t }: { t: Dictionary }) {
  return (
    <section className="bg-ink text-shell py-16 md:py-20">
      <div className="mx-auto max-w-2xl px-5 text-center md:px-10">
        <p className="font-display text-3xl font-medium md:text-4xl">{t.cta.inquire}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href={site.whatsApp.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1EBE5B]"
          >
            {chatIcon}
            {t.cta.bookWhatsApp}
          </a>
          <a
            href={`tel:${site.phone.e164}`}
            className="inline-flex items-center gap-2 rounded-full border border-shell/30 px-6 py-3 text-sm font-medium text-shell transition-colors hover:border-shell"
          >
            {phoneIcon}
            <span dir="ltr">{site.phone.display}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
