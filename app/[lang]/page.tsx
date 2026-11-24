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
    "@type": "Organization",
    name: site.domain,
    url: site.url,
    telephone: site.phone.e164,
    email: site.email.address,
  };

  return (
    <main className="relative isolate flex min-h-svh flex-col overflow-hidden bg-[linear-gradient(180deg,#5fb9ea_0%,#bfe5f8_42%,#2a95cd_43%,#a9dcee_76%,#f2ece4_77%)]">
      <HeroBackground alt={t.heroAlt} />

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-5 pt-5 pb-7 sm:px-8 md:px-12 md:pt-7 md:pb-10">
        <header className="flex justify-center md:justify-end">
          <LanguageSwitcher current={lang} label={t.languageLabel} />
        </header>

        <h1 className="font-brand text-glow mt-10 text-center text-[clamp(2.75rem,7.5vw,6.25rem)] leading-none font-normal tracking-tight text-white md:mt-1">
          {site.domain}
        </h1>

        <div className="mt-12 flex flex-col items-center gap-9 text-center md:mt-[7vh] md:items-start md:gap-[11vh] md:text-start">
          <a href={`tel:${site.phone.e164}`} className="group block rounded-lg outline-offset-8">
            <span className="label-caps text-navy/75">{t.callUs}</span>
            <span
              dir="ltr"
              className="font-brand mt-1 block text-[clamp(2.25rem,5.8vw,5.25rem)] leading-tight text-sea-deep transition-colors group-hover:text-navy"
            >
              {site.phone.display}
            </span>
          </a>

          <a href={`mailto:${site.email.address}`} className="group block rounded-lg outline-offset-8">
            <span className="label-caps text-white/90 text-glow">{t.emailUs}</span>
            <span
              dir="ltr"
              className="font-brand text-glow mt-1 block text-[clamp(1.5rem,3.1vw,2.85rem)] leading-tight text-white underline-offset-8 group-hover:underline"
            >
              {site.email.display}
            </span>
          </a>
        </div>

        <p className="mt-auto pt-6 text-center text-[clamp(0.875rem,1.6vw,1.25rem)] leading-snug text-navy md:pt-10 md:text-start">
          {taglineBefore}
          <bdi className="font-brand">{site.brand}</bdi>
          {taglineAfter}{" "}
          <span aria-hidden="true">🤙</span>
        </p>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  );
}
