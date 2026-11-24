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
} as const;

function ChatIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg className={className} {...iconProps}>
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    </svg>
  );
}

function PhoneIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg className={className} {...iconProps}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg className={className} {...iconProps}>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function ArrowIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg className={`${className} rtl:-scale-x-100`} {...iconProps}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

/* ---------- Contact card: label + value, details revealed on hover ---------- */

function ContactCard({
  href,
  external,
  icon,
  label,
  value,
  valueDir,
  detail,
}: {
  href: string;
  external?: boolean;
  icon: ReactNode;
  label: string;
  value: string;
  valueDir?: "ltr";
  detail: string;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      data-reveal=""
      className="group relative flex flex-col gap-3 py-8 md:px-8 md:first:ps-0 md:last:pe-0 outline-none"
    >
      <div className="flex items-center justify-between text-ink-soft">
        <span className="flex items-center gap-2.5">
          {icon}
          <span className="eyebrow">{label}</span>
        </span>
        <span className="text-ink/40 transition-all duration-300 group-hover:text-bronze group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
          <ArrowIcon />
        </span>
      </div>

      <span
        dir={valueDir}
        className="font-display text-[1.75rem] leading-tight font-medium text-ink break-words transition-colors duration-300 group-hover:text-bronze group-data-[open]:text-bronze rtl:text-right"
      >
        {value}
      </span>

      {/* Hidden until hover (mouse), focus (keyboard) or tap (touch, via TapToReveal) */}
      <span className="grid grid-rows-[0fr] opacity-0 transition-all duration-300 ease-out group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100 group-data-[open]:grid-rows-[1fr] group-data-[open]:opacity-100">
        <span className="overflow-hidden text-sm leading-relaxed text-ink-soft">{detail}</span>
      </span>

      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left rtl:origin-right scale-x-0 bg-bronze transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100 group-data-[open]:scale-x-100 md:inset-x-8 md:group-first:start-0 md:group-last:end-0" />
    </a>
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

  const bookingFields = [
    { label: t.filter.destination, value: t.filter.destinationPlaceholder },
    { label: t.filter.stayType, value: t.filter.stayTypePlaceholder },
    { label: t.filter.guests, value: t.filter.guestsPlaceholder },
  ];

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
              <ChatIcon className="size-4" />
              WhatsApp
            </a>
          </div>
        </header>

        {/* Headline */}
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 py-14 md:px-10 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow whitespace-nowrap text-ink/70 max-sm:text-[min(0.72rem,2.55vw)] max-sm:tracking-[0.06em]">
              {t.badge}
            </p>

            <h1 className="font-display mt-6 text-[2.6rem] leading-[1.04] font-medium tracking-[-0.01em] text-ink text-balance sm:text-6xl lg:text-[4.25rem]">
              {t.heroTitle}
            </h1>

            <p className="mx-auto mt-6 max-w-lg text-[15px] leading-relaxed text-ink/75 md:text-base">
              {t.heroSubtitle}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
              <a
                href={site.whatsApp.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-ink px-7 text-sm font-medium tracking-wide text-shell shadow-[0_10px_30px_-10px_rgb(15_42_63/0.6)] transition-colors duration-300 hover:bg-[#1c4260]"
              >
                <ChatIcon className="size-[18px]" />
                {t.ctaWhatsApp}
              </a>
              <a
                href={`tel:${site.phone.e164}`}
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-white/70 px-6 text-sm font-medium text-ink ring-1 ring-ink/10 backdrop-blur-md transition-colors duration-300 hover:bg-white hover:text-bronze"
              >
                <PhoneIcon className="size-[18px]" />
                <span dir="ltr">{site.phone.display}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Booking bar */}
        <div className="mx-auto w-full max-w-7xl px-5 pb-10 md:px-10 md:pb-14">
          <div className="grid grid-cols-1 overflow-hidden rounded-2xl bg-white/90 shadow-[0_30px_80px_-30px_rgb(15_42_63/0.45)] ring-1 ring-ink/5 backdrop-blur-md md:grid-cols-[1fr_1fr_1fr_auto]">
            {bookingFields.map((field, i) => (
              <div
                key={i}
                tabIndex={0}
                data-reveal=""
                className="group/field flex cursor-default flex-col gap-1 border-b border-ink/10 px-6 py-4 outline-none transition-colors duration-300 hover:bg-sand/40 focus-visible:bg-sand/40 data-[open]:bg-sand/40 md:border-b-0 md:border-e md:py-5"
              >
                <span className="eyebrow text-ink-soft transition-colors duration-300 group-hover/field:text-bronze group-data-[open]/field:text-bronze">
                  {field.label}
                </span>
                {/* Hidden until hover (mouse), focus (keyboard) or tap (touch, via TapToReveal) */}
                <span className="translate-y-1 text-[13px] text-ink opacity-0 transition-all duration-300 ease-out group-hover/field:translate-y-0 group-hover/field:opacity-100 group-focus-visible/field:translate-y-0 group-focus-visible/field:opacity-100 group-data-[open]/field:translate-y-0 group-data-[open]/field:opacity-100">
                  {field.value}
                </span>
              </div>
            ))}
            <a
              href={site.whatsApp.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group m-2 inline-flex items-center justify-center gap-2 rounded-xl bg-bronze px-7 py-4 text-sm font-medium tracking-wide text-white transition-colors duration-300 hover:bg-[#9a6b40]"
            >
              {t.filter.submit}
              <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
            </a>
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section className="mx-auto w-full max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <h2 className="font-display mx-auto max-w-2xl text-center text-4xl leading-tight font-medium text-ink text-balance md:text-5xl">
          {t.contactTitle}
        </h2>

        <div className="mt-10 grid grid-cols-1 divide-y divide-ink/10 border-y border-ink/10 md:mt-14 md:grid-cols-3 md:divide-x md:divide-y-0 md:rtl:divide-x-reverse">
          <ContactCard
            href={`tel:${site.phone.e164}`}
            icon={<PhoneIcon className="size-4" />}
            label={t.callUs}
            value={site.phone.display}
            valueDir="ltr"
            detail={t.callUsDesc}
          />
          <ContactCard
            href={site.whatsApp.link}
            external
            icon={<ChatIcon className="size-4" />}
            label={t.whatsApp}
            value={t.ctaWhatsApp}
            detail={t.whatsAppDesc}
          />
          <ContactCard
            href={`mailto:${site.email.address}`}
            icon={<MailIcon className="size-4" />}
            label={t.emailUs}
            value={site.email.display}
            valueDir="ltr"
            detail={t.emailDesc}
          />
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
