import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageCta, PageShell } from "@/components/page-shell";
import { getDictionary } from "@/lib/dictionaries";
import { hasLocale, localeInfo, locales } from "@/lib/i18n";
import { site } from "@/lib/site";

const alternates = Object.fromEntries(
  locales.map((l) => [localeInfo[l].htmlLang, `/${l}/kite-school`]),
);

export async function generateMetadata({ params }: PageProps<"/[lang]/kite-school">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = await getDictionary(lang);
  const p = t.pages.kiteSchool;
  return {
    title: p.metaTitle,
    description: p.metaDesc,
    alternates: { canonical: `/${lang}/kite-school`, languages: { ...alternates, "x-default": "/en/kite-school" } },
  };
}

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function KiteSchoolPage({ params }: PageProps<"/[lang]/kite-school">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);
  const p = t.pages.kiteSchool;

  return (
    <PageShell lang={lang} t={t} activePage="kiteSchool">
      {/* ——— HERO ——— */}
      <section className="border-b border-ink/8 bg-gradient-to-br from-[#e8f6ff] to-[#d0edf9] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <span className="eyebrow text-bronze">{p.badge}</span>
              <h1 className="font-display mt-4 whitespace-pre-line text-[min(10vw,3.5rem)] font-medium leading-[1.08] tracking-tight text-ink">
                {p.title}
              </h1>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-ink/70 md:text-lg">{p.subtitle}</p>

              {/* Price pill */}
              <div className="mt-8 inline-flex items-baseline gap-2 rounded-2xl bg-ink px-6 py-4">
                <span className="font-display text-4xl font-semibold text-shell">{p.price}</span>
                <span className="text-sm text-shell/60">{p.priceUnit}</span>
              </div>
              <p className="mt-3 text-sm text-ink/60">{p.lessonDetails}</p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/services/kite-school.webp"
              alt=""
              aria-hidden="true"
              className="hidden w-full max-w-lg rounded-2xl shadow-lg md:block md:order-first"
            />
          </div>
        </div>
      </section>

      {/* ——— COURSES ——— */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <h2 className="font-display text-2xl font-medium md:text-3xl">{p.lessonHeading}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {p.courses.map((c) => (
              <div key={c.name} className="rounded-2xl border border-ink/10 bg-white p-6 flex flex-col gap-3">
                <span className="font-display text-lg font-semibold text-ink">{c.name}</span>
                <span className="text-sm text-ink/60">{c.duration}</span>
                <span className="font-display text-2xl font-semibold text-bronze">{c.price}</span>
                <span className="text-sm text-ink/70">{c.note}</span>
                <a
                  href={site.whatsApp.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-block rounded-full bg-ink px-4 py-2 text-center text-sm font-medium text-shell transition-opacity hover:opacity-80"
                >
                  {t.cta.bookWhatsApp}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ——— INCLUDES ——— */}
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

      {/* ——— RENTALS ——— */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <h2 className="font-display text-2xl font-medium md:text-3xl">{p.rentHeading}</h2>
          <div className="mt-6 overflow-hidden rounded-2xl border border-ink/10">
            <table className="w-full text-sm">
              <tbody>
                {p.rentals.map((r, i) => (
                  <tr key={r.item} className={i % 2 === 0 ? "bg-white" : "bg-[#f7f4ef]"}>
                    <td className="px-6 py-4 font-medium text-ink">{r.item}</td>
                    <td className="px-6 py-4 text-end font-display font-bold text-ink text-[1.05rem]" dir="ltr">{r.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-ink/50">{p.rentNote}</p>
        </div>
      </section>

      {/* ——— LOCATION ——— */}
      <section className="border-t border-ink/8 py-10">
        <div className="mx-auto max-w-7xl px-5 md:px-10 flex items-center gap-3 text-ink/70">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="size-5 text-bronze shrink-0" aria-hidden>
            <path d="M20 10c0 4.99-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 14.99 4 10a8 8 0 0 1 16 0" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span>{p.location}</span>
        </div>
      </section>

      <PageCta t={t} />
    </PageShell>
  );
}
