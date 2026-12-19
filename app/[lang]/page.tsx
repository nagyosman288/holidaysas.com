import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { notFound } from "next/navigation";
import heroDesktop from "@/assets/hero-desktop.jpg";
import { HeroBackground } from "@/components/hero-background";
import { LanguageSwitcher } from "@/components/language-switcher";
import { DesktopNav } from "@/components/page-shell";
import { TapToReveal } from "@/components/tap-to-reveal";
import { getDictionary } from "@/lib/dictionaries";
import { hasLocale, localeInfo, locales } from "@/lib/i18n";
import { site } from "@/lib/site";

const languageAlternates = {
  ...Object.fromEntries(locales.map((l) => [localeInfo[l].htmlLang, `/${l}`])),
  "x-default": "/",
};

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = await getDictionary(lang);

  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: { canonical: `/${lang}`, languages: languageAlternates },
    openGraph: {
      type: "website",
      url: `/${lang}`,
      siteName: site.domain,
      title: t.meta.title,
      description: t.meta.description,
      locale: localeInfo[lang].ogLocale,
      alternateLocale: locales.filter((l) => l !== lang).map((l) => localeInfo[l].ogLocale),
      images: [{ url: heroDesktop.src, width: heroDesktop.width, height: heroDesktop.height, alt: t.heroAlt }],
    },
    twitter: { card: "summary_large_image" },
  };
}

/* ---------- Small line icons (1.5px stroke, inherit color) ---------- */

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: "size-[18px]",
} as const;

const icons = {
  chat: (
    <svg {...iconProps}>
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    </svg>
  ),
  phone: (
    <svg {...iconProps}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
  pin: (
    <svg {...iconProps}>
      <path d="M20 10c0 4.99-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 14.99 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  villa: (
    <svg {...iconProps}>
      <path d="M3 10.5 12 4l9 6.5" />
      <path d="M5 9v11h14V9" />
      <path d="M10 20v-5h4v5" />
    </svg>
  ),
  guests: (
    <svg {...iconProps}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  arrow: (
    <svg {...iconProps} className="size-[18px] rtl:-scale-x-100">
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  ),
  kite: (
    <svg {...iconProps}>
      <path d="M12 3 19 13 12 18 5 13Z" />
      <path d="M12 18 11 22" />
      <path d="M5 13h14M12 3v15" />
    </svg>
  ),
  bed: (
    <svg {...iconProps}>
      <path d="M2 4v16" />
      <path d="M2 8h18a2 2 0 0 1 2 2v10" />
      <path d="M2 17h20" />
      <path d="M6 8V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2" />
    </svg>
  ),
  van: (
    <svg {...iconProps}>
      <rect x="1" y="3" width="15" height="13" rx="2" />
      <path d="M16 8h4l3 5v3h-7V8Z" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  ),
  compass: (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="10" />
      <path d="m16.2 7.8-2.2 6.2-6.2 2.2 2.2-6.2 6.2-2.2Z" />
    </svg>
  ),
  key: (
    <svg {...iconProps}>
      <circle cx="7.5" cy="15.5" r="5.5" />
      <path d="m21 2-9.6 9.6" />
      <path d="m15.5 7.5 3 3L22 7l-3-3" />
    </svg>
  ),
};

/* ---------- Icon pill: only the icon shows; text slides out on hover / focus / tap ---------- */

const tones = {
  ink: "bg-ink text-shell shadow-[0_10px_30px_-10px_rgb(15_42_63/0.6)]",
  light:
    "bg-white/85 text-ink ring-1 ring-ink/10 backdrop-blur-md shadow-[0_10px_30px_-12px_rgb(15_42_63/0.35)] " +
    "hover:bg-white focus-visible:bg-white data-[open]:bg-white",
  bronze: "bg-bronze text-white shadow-[0_10px_30px_-10px_rgb(176_125_79/0.7)]",
  whatsapp: "bg-[#25D366] text-white hover:bg-[#1EBE5B] shadow-[0_10px_30px_-10px_rgb(37_211_102/0.7)]",
} as const;

/*
 * Each pill sits in a fixed 48px slot (see Slot). When it opens it floats above its
 * neighbours (z-index) instead of pushing them, so nothing ever moves or wraps.
 * The open width is capped by the slot's --cap so the pill stays on screen;
 * longer text wraps to a second line inside the pill.
 */
const revealOuter =
  "max-w-0 overflow-hidden opacity-0 transition-[max-width,opacity] duration-500 ease-out " +
  "group-hover:max-w-[min(20rem,var(--cap))] group-hover:opacity-100 " +
  "group-focus-visible:max-w-[min(20rem,var(--cap))] group-focus-visible:opacity-100 " +
  "group-data-[open]:max-w-[min(20rem,var(--cap))] group-data-[open]:opacity-100";

const revealInner = "w-max max-w-[min(20rem,var(--cap))] py-1.5 leading-tight";

const pillBase =
  "group absolute top-0 inline-flex min-h-12 items-center overflow-hidden rounded-[1.5rem] outline-none " +
  "transition-colors duration-300 hover:z-20 focus-visible:z-20 data-[open]:z-20 focus-visible:ring-2 focus-visible:ring-bronze";

/** Normal pills grow toward the end; a `flip` pill (last in a row, phones only) grows toward the start. */
const growEnd = { pill: "start-0", text: "pe-5" };
const growFlip = {
  pill: "start-0 max-md:start-auto max-md:end-0 max-md:flex-row-reverse",
  text: "pe-5 max-md:pe-0 max-md:ps-5",
};

/**
 * Fixed 48px slot. `index` = position in the row (gap 10px).
 * --cap = room left to the screen edge: 100vw - page padding (40) - slots before - own icon (48) - safety (8).
 * A flipped slot on phones may only grow back over the slots before it.
 */
function Slot({ index, flip, children }: { index: number; flip?: boolean; children: ReactNode }) {
  const vars = {
    "--cap-end": `calc(100vw - ${96 + index * 58}px)`,
    "--cap-start": `${index * 58 - 8}px`,
  } as CSSProperties;
  return (
    <div
      style={vars}
      className={`relative size-12 shrink-0 [--cap:var(--cap-end)] ${flip ? "max-md:[--cap:var(--cap-start)]" : ""}`}
    >
      {children}
    </div>
  );
}

function IconLink({
  href,
  external,
  tone,
  icon,
  flip,
  children,
}: {
  href: string;
  external?: boolean;
  tone: keyof typeof tones;
  icon: ReactNode;
  flip?: boolean;
  children: ReactNode;
}) {
  const grow = flip ? growFlip : growEnd;
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      data-reveal=""
      className={`${pillBase} ${grow.pill} ${tones[tone]} text-sm font-medium tracking-wide`}
    >
      <span className="grid size-12 shrink-0 place-items-center">{icon}</span>
      <span className={revealOuter}>
        <span className={`${revealInner} ${grow.text} block`}>{children}</span>
      </span>
    </a>
  );
}

function IconChip({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div tabIndex={0} data-reveal="" className={`${pillBase} ${growEnd.pill} ${tones.light} cursor-default`}>
      <span className="grid size-12 shrink-0 place-items-center text-ink">{icon}</span>
      <span className={revealOuter}>
        <span className={`${revealInner} ${growEnd.text} flex flex-col gap-0.5`}>
          <span className="eyebrow text-[0.62rem] text-bronze">{label}</span>
          <span className="text-[13px] text-ink">{value}</span>
        </span>
      </span>
    </div>
  );
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: site.domain,
    url: site.url,
    telephone: site.phone.e164,
    email: site.email.address,
    parentOrganization: {
      "@type": "Organization",
      name: site.brand,
    },
  };

  return (
    <main className="min-h-screen bg-shell text-ink overflow-x-hidden">
      {/* ================= HERO ================= */}
      <section className="relative isolate flex min-h-svh flex-col">
        <HeroBackground alt={t.heroAlt} />

        {/* Header */}
        <header className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 pt-6 md:px-10 md:pt-8">
          <a href={`/${lang}`} dir="ltr" className="flex flex-col leading-none">
            <span className="font-display text-[1.7rem] font-semibold tracking-tight text-ink">
              Holidays<span className="text-bronze">AS</span>
            </span>
            {/* Mobile only: "Select" under the logo */}
            <span className="md:hidden py-1 font-display text-[24px] font-semibold tracking-tight text-black">
              Select
            </span>
            <span className="mt-1 text-[7px] font-medium uppercase tracking-[0.3em] text-ink/55">
              by {site.brand}
            </span>
          </a>

          <DesktopNav lang={lang} t={t} activePage="home" />

          <div className="flex items-center gap-4 md:gap-6">
            <LanguageSwitcher current={lang} label={t.languageLabel} />
            <a
              href={site.whatsApp.link}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-ink/20 px-4 py-2 text-[13px] font-medium text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-shell"
            >
              <svg {...iconProps} className="size-4">
                <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
              </svg>
              WhatsApp
            </a>
          </div>
        </header>

        {/* Headline (start-aligned, leaves the photo clear) */}
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-5 pt-16 md:justify-center md:px-10 md:pt-20 md:pb-16">
          <div className="max-w-xl">
            <p className="eyebrow whitespace-nowrap text-ink/70 max-sm:text-[min(0.72rem,2.55vw)] max-sm:tracking-[0.06em]">
              {t.badge}
            </p>

            <h1 className="font-display mt-4 text-[min(7vw,2.6rem)] leading-[1.08] font-medium tracking-[-0.01em] text-ink sm:mt-5 sm:text-5xl lg:text-[3.6rem]">
              {t.heroTitle}
            </h1>

            <p className="mt-3 text-[min(3.6vw,0.95rem)] leading-relaxed text-ink/75 sm:mt-5 sm:max-w-md sm:text-base">
              {t.heroSubtitle}
            </p>

            {/* Visits counter */}
            <div className="mt-4 inline-flex items-baseline gap-1.5 rounded-full bg-ink/8 px-4 py-1.5">
              <span className="font-display text-lg font-semibold text-bronze" dir="ltr">{t.visits}</span>
              <span className="text-xs font-medium text-ink/60">{t.visitsLabel}</span>
            </div>

            <div className="mt-6 flex flex-nowrap items-center gap-2.5 sm:mt-8">
              <Slot index={0}>
                <IconLink href={site.whatsApp.link} external tone="whatsapp" icon={icons.chat}>
                  {t.ctaWhatsApp}
                </IconLink>
              </Slot>
              <Slot index={1}>
                <IconLink href={`tel:${site.phone.e164}`} tone="light" icon={icons.phone}>
                  <span dir="ltr">{site.phone.display}</span>
                </IconLink>
              </Slot>
            </div>

            {/* ── Service page quick links — icon only, text on hover ── */}
            <div className="mt-3 flex flex-nowrap items-center gap-2.5">
              <Slot index={0}>
                <IconLink href={`/${lang}/kite-school`} tone="light" icon={icons.kite}>
                  {t.nav.kiteSchool}
                </IconLink>
              </Slot>
              <Slot index={1}>
                <IconLink href={`/${lang}/studios`} tone="light" icon={icons.bed}>
                  {t.nav.studios}
                </IconLink>
              </Slot>
              <Slot index={2}>
                <IconLink href={`/${lang}/transport`} tone="light" icon={icons.van}>
                  {t.nav.transport}
                </IconLink>
              </Slot>
              <Slot index={3}>
                <IconLink href={`/${lang}/kite-safari`} tone="light" icon={icons.compass}>
                  {t.nav.kiteSafari}
                </IconLink>
              </Slot>
              <Slot index={4} flip>
                <IconLink href={`/${lang}/rent`} tone="light" icon={icons.key} flip>
                  {t.nav.rent}
                </IconLink>
              </Slot>
            </div>
          </div>
        </div>

        {/* Booking chips (start-aligned) */}
        <div className="mx-auto w-full max-w-7xl px-5 pt-10 pb-8 md:px-10 md:pb-12">
          {/* One line of four fixed slots: an open pill floats over its neighbours */}
          <div className="flex flex-nowrap items-center gap-2.5">
            <Slot index={0}>
              <IconChip icon={icons.pin} label={t.filter.destination} value={t.filter.destinationPlaceholder} />
            </Slot>
            <Slot index={1}>
              <IconChip icon={icons.villa} label={t.filter.stayType} value={t.filter.stayTypePlaceholder} />
            </Slot>
            <Slot index={2}>
              <IconChip icon={icons.guests} label={t.filter.guests} value={t.filter.guestsPlaceholder} />
            </Slot>
            <Slot index={3} flip>
              <IconLink href={site.whatsApp.link} external tone="bronze" icon={icons.arrow} flip>
                {t.filter.submit}
              </IconLink>
            </Slot>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-ink text-shell/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 text-xs md:flex-row md:px-10">
          <div className="flex flex-col items-center gap-1.5 md:flex-row md:gap-4">
            <span dir="ltr" className="font-display text-lg font-semibold text-shell">
              Holidays<span className="text-bronze">AS</span>
            </span>
            <span>{t.footerRights}</span>
          </div>
          <div className="flex items-center gap-5">
            <a href={`tel:${site.phone.e164}`} dir="ltr" className="transition-colors hover:text-shell">
              {site.phone.display}
            </a>
            <a href={`mailto:${site.email.address}`} className="transition-colors hover:text-shell">
              {site.email.display}
            </a>
          </div>
        </div>
      </footer>

      <TapToReveal />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  );
}
