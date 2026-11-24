import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import heroDesktop from "@/assets/hero-desktop.jpg";
import { HeroBackground } from "@/components/hero-background";
import { LanguageSwitcher } from "@/components/language-switcher";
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
};

/* ---------- Icon pill: only the icon shows; text slides out on hover / focus / tap ---------- */

const tones = {
  ink: "bg-ink text-shell shadow-[0_10px_30px_-10px_rgb(15_42_63/0.6)]",
  light: "bg-white/85 text-ink ring-1 ring-ink/10 backdrop-blur-md shadow-[0_10px_30px_-12px_rgb(15_42_63/0.35)]",
  bronze: "bg-bronze text-white shadow-[0_10px_30px_-10px_rgb(176_125_79/0.7)]",
  whatsapp: "bg-[#25D366] text-white hover:bg-[#1EBE5B] shadow-[0_10px_30px_-10px_rgb(37_211_102/0.7)]",
} as const;

/*
 * Open width is capped so two pills always fit on one line, even on small phones:
 * 100vw - page padding (2 x 20px) - neighbour icon (48px) - gap (10px) - own icon (48px) - safety.
 * Longer text wraps to a second line inside the pill instead of pushing anything to a new line.
 */
const revealOuter =
  "max-w-0 overflow-hidden opacity-0 transition-[max-width,opacity] duration-500 ease-out " +
  "group-hover:max-w-[min(20rem,calc(100vw-160px))] group-hover:opacity-100 " +
  "group-focus-visible:max-w-[min(20rem,calc(100vw-160px))] group-focus-visible:opacity-100 " +
  "group-data-[open]:max-w-[min(20rem,calc(100vw-160px))] group-data-[open]:opacity-100";

const revealInner = "w-max max-w-[min(20rem,calc(100vw-160px))] py-1.5 pe-5 leading-tight";

const pillBase =
  "group inline-flex min-h-12 items-center overflow-hidden rounded-[1.5rem] outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-bronze";

function IconLink({
  href,
  external,
  tone,
  icon,
  children,
}: {
  href: string;
  external?: boolean;
  tone: keyof typeof tones;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      data-reveal=""
      className={`${pillBase} ${tones[tone]} text-sm font-medium tracking-wide`}
    >
      <span className="grid size-12 shrink-0 place-items-center">{icon}</span>
      <span className={revealOuter}>
        <span className={`${revealInner} block`}>{children}</span>
      </span>
    </a>
  );
}

function IconChip({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div tabIndex={0} data-reveal="" className={`${pillBase} ${tones.light} cursor-default`}>
      <span className="grid size-12 shrink-0 place-items-center text-ink">{icon}</span>
      <span className={revealOuter}>
        <span className={`${revealInner} flex flex-col gap-0.5`}>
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
            <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.3em] text-ink/55">
              by {site.brand}
            </span>
          </a>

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
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-5 pt-10 md:justify-center md:px-10 md:pt-0 md:pb-16">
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

            <div className="mt-6 flex flex-nowrap items-center gap-2.5 sm:mt-8">
              <IconLink href={site.whatsApp.link} external tone="whatsapp" icon={icons.chat}>
                {t.ctaWhatsApp}
              </IconLink>
              <IconLink href={`tel:${site.phone.e164}`} tone="light" icon={icons.phone}>
                <span dir="ltr">{site.phone.display}</span>
              </IconLink>
            </div>
          </div>
        </div>

        {/* Booking chips (start-aligned) */}
        <div className="mx-auto w-full max-w-7xl px-5 pt-10 pb-8 md:px-10 md:pb-12">
          {/* Two fixed rows of two: opening a pill never wraps its neighbour to another line */}
          <div className="flex flex-col items-start gap-2.5">
            <div className="flex flex-nowrap items-center gap-2.5">
              <IconChip icon={icons.pin} label={t.filter.destination} value={t.filter.destinationPlaceholder} />
              <IconChip icon={icons.villa} label={t.filter.stayType} value={t.filter.stayTypePlaceholder} />
            </div>
            <div className="flex flex-nowrap items-center gap-2.5">
              <IconChip icon={icons.guests} label={t.filter.guests} value={t.filter.guestsPlaceholder} />
              <IconLink href={site.whatsApp.link} external tone="bronze" icon={icons.arrow}>
                {t.filter.submit}
              </IconLink>
            </div>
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
