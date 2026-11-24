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
    <main className="relative min-h-screen flex flex-col justify-between text-white selection:bg-sky-400 selection:text-slate-950 overflow-x-hidden">
      <HeroBackground alt={t.heroAlt} />

      {/* Top Header */}
      <header className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <a href={`/${lang}`} className="group flex items-center gap-3">
          <div className="size-11 rounded-2xl bg-gradient-to-tr from-sky-500 via-blue-600 to-amber-400 p-0.5 shadow-lg shadow-sky-500/20 group-hover:scale-105 transition-transform duration-300">
            <div className="size-full bg-slate-950/90 rounded-[14px] flex items-center justify-center backdrop-blur-sm">
              <svg className="size-6 text-amber-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="4" fill="currentColor" fillOpacity="0.2" />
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
            <span className="font-brand font-bold text-xl sm:text-2xl tracking-tight text-white group-hover:text-sky-300 transition-colors">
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
            className="hidden md:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-xs font-semibold ring-1 ring-emerald-500/40 backdrop-blur-md transition-all shadow-sm"
          >
            <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>WhatsApp</span>
          </a>
        </div>
      </header>

      {/* Main Hero & Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 flex-1 flex flex-col justify-center">
        
        {/* Hero Heading Section */}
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

          {/* Majestic Main Headline */}
          <h1 className="font-brand text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6 text-white drop-shadow-2xl">
            <span className="bg-gradient-to-r from-white via-sky-100 to-amber-200 bg-clip-text text-transparent">
              {site.domain}
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-xl text-slate-200 leading-relaxed max-w-2xl font-light mb-4 drop-shadow">
            {t.subheading}
          </p>

          {/* Tagline by D@yDok */}
          <div className="inline-flex items-center gap-2 text-sm sm:text-base text-sky-200/90 font-medium bg-sky-950/40 px-4 py-1.5 rounded-full border border-sky-400/20 backdrop-blur-md">
            <span>{taglineBefore}</span>
            <strong className="text-amber-300 font-bold tracking-wide">{site.brand}</strong>
            <span>{taglineAfter}</span>
            <span aria-hidden="true" className="text-lg">🏖️</span>
          </div>
        </div>

        {/* 3 Core Contact Cards (Phone, WhatsApp, Email) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12 sm:mt-16 max-w-5xl mx-auto w-full">
          
          {/* Phone Call Card */}
          <a
            href={`tel:${site.phone.e164}`}
            className="group relative flex flex-col p-6 rounded-3xl bg-slate-900/60 hover:bg-slate-900/80 border border-white/10 hover:border-amber-400/50 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-amber-500/10"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="size-12 rounded-2xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-300 group-hover:scale-110 group-hover:bg-amber-400 group-hover:text-slate-950 transition-all duration-300">
                <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10">
                24/7
              </span>
            </div>
            <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">
              {t.callUs}
            </span>
            <span dir="ltr" className="font-brand text-2xl lg:text-3xl font-bold text-white group-hover:text-amber-300 transition-colors mb-2">
              {site.phone.display}
            </span>
            <span className="text-xs text-slate-300/80 mt-auto">
              {t.callUsSubtitle}
            </span>
          </a>

          {/* WhatsApp Direct Card (Featured / Highlighted) */}
          <a
            href={site.whatsApp.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col p-6 rounded-3xl bg-gradient-to-b from-emerald-950/70 to-slate-900/80 hover:from-emerald-900/80 hover:to-slate-900/90 border border-emerald-500/40 hover:border-emerald-400 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-emerald-500/20 ring-1 ring-emerald-500/20"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="size-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-300 group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-all duration-300">
                <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                  <path d="M8 12h.01" />
                  <path d="M12 12h.01" />
                  <path d="M16 12h.01" />
                </svg>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Online
              </span>
            </div>
            <span className="text-xs uppercase tracking-wider text-emerald-300/90 font-semibold mb-1">
              {t.whatsApp}
            </span>
            <span className="font-brand text-2xl lg:text-3xl font-bold text-white group-hover:text-emerald-300 transition-colors mb-2">
              {t.whatsAppChat}
            </span>
            <span className="text-xs text-slate-200/80 mt-auto flex items-center gap-1">
              <span>{t.whatsAppSubtitle}</span>
              <span className="text-emerald-400 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform">→</span>
            </span>
          </a>

          {/* Email Card */}
          <a
            href={`mailto:${site.email.address}`}
            className="group relative flex flex-col p-6 rounded-3xl bg-slate-900/60 hover:bg-slate-900/80 border border-white/10 hover:border-sky-400/50 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-sky-500/10"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="size-12 rounded-2xl bg-sky-400/15 border border-sky-400/30 flex items-center justify-center text-sky-300 group-hover:scale-110 group-hover:bg-sky-400 group-hover:text-slate-950 transition-all duration-300">
                <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10">
                Concierge
              </span>
            </div>
            <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">
              {t.emailUs}
            </span>
            <span dir="ltr" className="font-brand text-xl sm:text-2xl font-bold text-white group-hover:text-sky-300 transition-colors mb-2 break-all">
              {site.email.display}
            </span>
            <span className="text-xs text-slate-300/80 mt-auto">
              {t.emailSubtitle}
            </span>
          </a>

        </div>

        {/* Features Row */}
        <div className="mt-16 sm:mt-20 max-w-5xl mx-auto w-full">
          <h2 className="text-center text-xs uppercase tracking-widest text-slate-400 font-semibold mb-8">
            {t.featuresTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="flex items-start gap-4 p-5 rounded-2xl bg-slate-950/40 border border-white/10 backdrop-blur-md">
              <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-400 shrink-0">
                <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M2 12h20" />
                  <path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6" />
                  <path d="M4 12V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-semibold text-white mb-1">{t.features.beachTitle}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{t.features.beachDesc}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-2xl bg-slate-950/40 border border-white/10 backdrop-blur-md">
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 shrink-0">
                <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-semibold text-white mb-1">{t.features.vipTitle}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{t.features.vipDesc}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-2xl bg-slate-950/40 border border-white/10 backdrop-blur-md">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 shrink-0">
                <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-semibold text-white mb-1">{t.features.supportTitle}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{t.features.supportDesc}</p>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Footer */}
      <footer className="relative z-10 w-full border-t border-white/10 bg-slate-950/80 backdrop-blur-xl py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="font-brand font-bold text-white text-sm">HolidaysAS</span>
            <span>•</span>
            <span>{t.footerNote}</span>
          </div>

          <div className="flex items-center gap-5">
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
