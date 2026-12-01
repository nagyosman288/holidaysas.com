import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageCta, PageShell } from "@/components/page-shell";
import { getDictionary } from "@/lib/dictionaries";
import { hasLocale, localeInfo, locales } from "@/lib/i18n";

const alternates = Object.fromEntries(
  locales.map((l) => [localeInfo[l].htmlLang, `/${l}/kite-safari`]),
);

export async function generateMetadata({ params }: PageProps<"/[lang]/kite-safari">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = await getDictionary(lang);
  const p = t.pages.kiteSafari;
  return {
    title: p.metaTitle,
    description: p.metaDesc,
    alternates: { canonical: `/${lang}/kite-safari`, languages: { ...alternates, "x-default": "/en/kite-safari" } },
  };
}

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function KiteSafariPage({ params }: PageProps<"/[lang]/kite-safari">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);
  const p = t.pages.kiteSafari;

  return (
    <PageShell lang={lang} t={t} activePage="kiteSafari">
      {/* HERO */}
      <section className="border-b border-ink/8 bg-gradient-to-br from-[#e6f0ff] to-[#cce0f5] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <span className="eyebrow text-bronze">{p.badge}</span>
              <h1 className="font-display mt-4 whitespace-pre-line text-[min(10vw,3.5rem)] font-medium leading-[1.08] tracking-tight text-ink">
                {p.title}
              </h1>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-ink/70 md:text-lg">{p.subtitle}</p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/services/kite-safari.webp"
              alt=""
              aria-hidden="true"
              className="hidden w-full max-w-lg rounded-2xl shadow-lg md:block md:order-first"
            />
          </div>
        </div>
      </section>

      {/* TRIPS */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <h2 className="font-display text-2xl font-medium md:text-3xl">{p.tripsHeading}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {p.trips.map((trip) => (
              <div key={trip.name} className="rounded-2xl border border-ink/10 bg-white p-6 flex flex-col gap-3">
                <span className="font-display text-xl font-semibold text-ink">{trip.name}</span>
                <div className="flex items-center gap-4 text-sm">
                  <span className="rounded-full bg-bronze/10 px-3 py-1 text-bronze font-medium">{trip.duration}</span>
                  <span className="text-ink/60">{trip.spots} {trip.spots === 1 ? "spot" : "spots"}</span>
                </div>
                <span className="text-sm text-ink/70">{trip.note}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INCLUDES */}
      <section className="bg-[#f7f4ef] py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {p.includes.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-ink">
                <span className="mt-0.5 size-5 shrink-0 rounded-full bg-bronze/15 text-center text-bronze leading-5 font-bold">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SPOTS */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <h2 className="font-display text-2xl font-medium md:text-3xl">{p.spotsHeading}</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {p.spots.map((spot) => (
              <li key={spot} className="rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-medium text-ink">
                {spot}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PageCta t={t} />
    </PageShell>
  );
}
