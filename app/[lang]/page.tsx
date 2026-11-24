import type { Metadata } from "next";
import { notFound } from "next/navigation";
import heroDesktop from "@/assets/hero-desktop.jpg";
import { HeroBackground } from "@/components/hero-background";
import { LanguageSwitcher } from "@/components/language-switcher";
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

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);

  const [taglineBefore, taglineAfter = ""] = t.tagline.split("{brand}");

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
    <main className="relative min-h-screen flex flex-col justify-between text-white selection:bg-amber-400 selection:text-slate-950 overflow-x-hidden">
      <HeroBackground alt={t.heroAlt} />

      {/* Navigation Header */}
      <header className="relative z-30 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-3 flex flex-col sm:flex-row items-center justify-between gap-4">
        <a href={`/${lang}`} className="group flex items-center gap-3">
          <div className="size-11 rounded-2xl bg-gradient-to-tr from-sky-400 via-blue-500 to-amber-300 p-0.5 shadow-lg shadow-sky-500/25 group-hover:scale-105 transition-transform duration-300">
            <div className="size-full bg-slate-950/90 rounded-[14px] flex items-center justify-center backdrop-blur-sm">
              <svg className="size-6 text-amber-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="4" fill="currentColor" fillOpacity="0.25" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </svg>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-brand font-extrabold text-2xl tracking-tight text-white group-hover:text-sky-300 transition-colors">
              Holidays<span className="text-amber-300">AS</span>
            </span>
            <span className="text-[11px] uppercase tracking-widest text-slate-300 font-medium">
              by <span className="text-amber-200/90 font-semibold">{site.brand}</span>
            </span>
          </div>
        </a>

        <div className="flex items-center gap-3">
          <LanguageSwitcher current={lang} label={t.languageLabel} />

          <a
            href={site.whatsApp.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-xs sm:text-sm font-semibold ring-1 ring-emerald-500/40 backdrop-blur-md transition-all shadow-md hover:scale-105"
          >
            <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>WhatsApp</span>
          </a>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 flex-1 flex flex-col justify-center">

        {/* Hero Section */}
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/70 border border-white/15 backdrop-blur-xl shadow-xl shadow-black/30 mb-6">
            <span className="relative flex size-2.5">
              <span className="animate-ping absolute inline-flex size-full rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex rounded-full size-2.5 bg-amber-400" />
            </span>
            <span className="text-xs sm:text-sm font-medium tracking-wide text-amber-200">
              {t.badge}
            </span>
          </div>

          {/* Grand Headline */}
          <h1 className="font-brand text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.15] mb-6 text-white drop-shadow-2xl">
            <span className="bg-gradient-to-r from-white via-sky-100 to-amber-200 bg-clip-text text-transparent">
              {t.heroTitle}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-xl text-slate-200 leading-relaxed max-w-2xl font-light mb-6 drop-shadow">
            {t.heroSubtitle}
          </p>

          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 text-sm sm:text-base text-sky-200/90 font-medium bg-sky-950/50 px-5 py-2 rounded-full border border-sky-400/25 backdrop-blur-md mb-8">
            <span>{taglineBefore}</span>
            <strong className="text-amber-300 font-bold tracking-wide">{site.brand}</strong>
            <span>{taglineAfter}</span>
            <span aria-hidden="true" className="text-lg">🏖️</span>
          </div>

          {/* Dual Main CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <a
              href={site.whatsApp.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-bold text-base sm:text-lg shadow-xl shadow-emerald-500/25 ring-1 ring-white/25 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <svg className="size-6 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                <path d="M8 12h.01" />
                <path d="M12 12h.01" />
                <path d="M16 12h.01" />
              </svg>
              <span>{t.ctaWhatsApp}</span>
            </a>

            <a
              href={`tel:${site.phone.e164}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-2xl bg-slate-900/70 hover:bg-slate-900/90 border border-white/20 hover:border-amber-400/50 text-white font-semibold text-base sm:text-lg backdrop-blur-xl shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <svg className="size-5 shrink-0 text-amber-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span dir="ltr">{site.phone.display}</span>
            </a>
          </div>
        </div>

        {/* Quick Vacation Finder / Interactive Booking Inquiry Bar */}
        <div className="mt-14 sm:mt-20 max-w-5xl mx-auto w-full">
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/75 border border-white/15 backdrop-blur-2xl shadow-2xl shadow-black/40">
            <h2 className="text-lg sm:text-xl font-bold text-white mb-6 flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-amber-400" />
              <span>{t.filter.title}</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-center">
                <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">
                  {t.filter.destination}
                </span>
                <span className="text-sm sm:text-base text-white font-medium">
                  {t.filter.destinationPlaceholder}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-center">
                <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">
                  {t.filter.stayType}
                </span>
                <span className="text-sm sm:text-base text-white font-medium">
                  {t.filter.stayTypePlaceholder}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-center">
                <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">
                  {t.filter.guests}
                </span>
                <span className="text-sm sm:text-base text-white font-medium">
                  {t.filter.guestsPlaceholder}
                </span>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <a
                href={site.whatsApp.link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-sm sm:text-base shadow-lg shadow-amber-400/20 transition-all duration-200 hover:scale-[1.02] active:scale-95"
              >
                <span>{t.filter.submit}</span>
                <span className="text-lg">→</span>
              </a>
            </div>
          </div>
        </div>

        {/* Curated Stays / Destinations Grid */}
        <div className="mt-20 sm:mt-24 max-w-6xl mx-auto w-full">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-widest text-amber-300 font-semibold mb-2 block">
              {site.domain}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
              {t.destinationsTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
              {t.destinationsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {t.destinations.map((dest, idx) => (
              <div
                key={idx}
                className="group relative flex flex-col rounded-3xl bg-slate-900/70 border border-white/15 hover:border-amber-400/50 backdrop-blur-xl p-6 sm:p-7 shadow-xl shadow-black/20 hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/30">
                    {dest.tag}
                  </span>
                  <div className="flex items-center gap-1 text-xs font-bold text-amber-300 bg-black/40 px-2.5 py-1 rounded-full border border-white/10">
                    <span>★</span>
                    <span>{dest.rating}</span>
                  </div>
                </div>

                <h3 className="font-brand text-2xl font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">
                  {dest.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-6 font-light">
                  {dest.desc}
                </p>

                {/* Features Badges */}
                <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                  {dest.features.map((feat, fIdx) => (
                    <span
                      key={fIdx}
                      className="text-xs px-2.5 py-1 rounded-lg bg-white/5 text-slate-300 border border-white/10 font-medium"
                    >
                      {feat}
                    </span>
                  ))}
                </div>

                <a
                  href={`https://wa.me/20157827400?text=Hello%20HolidaysAS,%20I%20am%20interested%20in:%20${encodeURIComponent(dest.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-white/10 hover:bg-emerald-500 hover:text-white text-slate-200 text-sm font-semibold border border-white/15 transition-all duration-200"
                >
                  <span>{t.ctaWhatsApp}</span>
                  <span>→</span>
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose HolidaysAS Section */}
        <div className="mt-20 sm:mt-24 max-w-5xl mx-auto w-full">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-white mb-2">
              {t.whyTitle}
            </h2>
            <p className="text-sm text-slate-300 font-light">
              {t.whySubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {t.whyList.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 p-6 rounded-2xl bg-slate-950/60 border border-white/10 backdrop-blur-md"
              >
                <div className="size-10 rounded-xl bg-gradient-to-tr from-sky-500 to-amber-300 flex items-center justify-center text-slate-950 font-bold shrink-0">
                  {idx + 1}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Hub (3 Modern Action Cards) */}
        <div className="mt-20 sm:mt-24 max-w-5xl mx-auto w-full">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-3xl font-extrabold text-white mb-2">
              {t.contactTitle}
            </h2>
            <p className="text-sm text-slate-300 font-light">
              {t.contactSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Phone Card */}
            <a
              href={`tel:${site.phone.e164}`}
              className="group flex flex-col p-6 rounded-3xl bg-slate-900/75 hover:bg-slate-900 border border-white/10 hover:border-amber-400/50 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className="size-12 rounded-2xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-300 mb-4 group-hover:scale-110 transition-transform">
                <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">
                {t.callUs}
              </span>
              <span dir="ltr" className="font-brand text-2xl font-bold text-white group-hover:text-amber-300 transition-colors mb-2">
                {site.phone.display}
              </span>
              <span className="text-xs text-slate-300/80 mt-auto">
                {t.callUsDesc}
              </span>
            </a>

            {/* WhatsApp Card (Featured) */}
            <a
              href={site.whatsApp.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col p-6 rounded-3xl bg-gradient-to-b from-emerald-950/80 to-slate-900/90 hover:from-emerald-900/90 hover:to-slate-900 border border-emerald-500/40 hover:border-emerald-400 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ring-1 ring-emerald-500/20"
            >
              <div className="size-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-300 mb-4 group-hover:scale-110 transition-transform">
                <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                  <path d="M8 12h.01" />
                  <path d="M12 12h.01" />
                  <path d="M16 12h.01" />
                </svg>
              </div>
              <span className="text-xs uppercase tracking-wider text-emerald-300/90 font-semibold mb-1">
                {t.whatsApp}
              </span>
              <span className="font-brand text-2xl font-bold text-white group-hover:text-emerald-300 transition-colors mb-2">
                {t.ctaWhatsApp}
              </span>
              <span className="text-xs text-slate-200/80 mt-auto flex items-center gap-1">
                <span>{t.whatsAppDesc}</span>
                <span className="text-emerald-400 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform">→</span>
              </span>
            </a>

            {/* Email Card */}
            <a
              href={`mailto:${site.email.address}`}
              className="group flex flex-col p-6 rounded-3xl bg-slate-900/75 hover:bg-slate-900 border border-white/10 hover:border-sky-400/50 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className="size-12 rounded-2xl bg-sky-400/15 border border-sky-400/30 flex items-center justify-center text-sky-300 mb-4 group-hover:scale-110 transition-transform">
                <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </div>
              <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">
                {t.emailUs}
              </span>
              <span dir="ltr" className="font-brand text-xl font-bold text-white group-hover:text-sky-300 transition-colors mb-2 break-all">
                {site.email.display}
              </span>
              <span className="text-xs text-slate-300/80 mt-auto">
                {t.emailDesc}
              </span>
            </a>
          </div>
        </div>

      </div>

      {/* Luxury Footer */}
      <footer className="relative z-20 w-full border-t border-white/10 bg-slate-950/85 backdrop-blur-2xl py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-start">
            <span className="font-brand font-bold text-white text-base">HolidaysAS</span>
            <span className="hidden sm:inline">•</span>
            <span>{t.footerRights}</span>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium">
            <a href={`tel:${site.phone.e164}`} className="hover:text-amber-300 transition-colors">
              {site.phone.display}
            </a>
            <span>•</span>
            <a href={`mailto:${site.email.address}`} className="hover:text-sky-300 transition-colors">
              {site.email.display}
            </a>
            <span>•</span>
            <a href={site.whatsApp.link} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-300 transition-colors">
              WhatsApp
            </a>
          </div>
        </div>
      </footer>

      {/* Structured SEO Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  );
}
