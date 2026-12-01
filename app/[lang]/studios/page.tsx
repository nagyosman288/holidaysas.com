import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageCta, PageShell } from "@/components/page-shell";
import { getDictionary } from "@/lib/dictionaries";
import { hasLocale, localeInfo, locales } from "@/lib/i18n";

const alternates = Object.fromEntries(
  locales.map((l) => [localeInfo[l].htmlLang, `/${l}/studios`]),
);

export async function generateMetadata({ params }: PageProps<"/[lang]/studios">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = await getDictionary(lang);
  const p = t.pages.studios;
  return {
    title: p.metaTitle,
    description: p.metaDesc,
    alternates: { canonical: `/${lang}/studios`, languages: { ...alternates, "x-default": "/en/studios" } },
  };
}

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function StudiosPage({ params }: PageProps<"/[lang]/studios">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);
  const p = t.pages.studios;

  return (
    <PageShell lang={lang} t={t} activePage="studios">
      {/* HERO */}
      <section className="border-b border-ink/8 bg-gradient-to-br from-[#f5f0e8] to-[#ede6d6] py-20 md:py-28">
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
              src="/images/services/studios.webp"
              alt=""
              aria-hidden="true"
              className="hidden w-full max-w-lg rounded-2xl shadow-lg md:block md:order-first"
            />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <h2 className="font-display text-2xl font-medium md:text-3xl">{p.featuresHeading}</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {p.features.map((f) => (
              <li key={f} className="flex items-start gap-3 rounded-2xl border border-ink/10 bg-white p-5 text-sm font-medium text-ink">
                <span className="mt-0.5 size-5 shrink-0 rounded-full bg-bronze/15 text-center text-bronze leading-5 font-bold">✓</span>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* STAY OPTIONS */}
      <section className="bg-[#f7f4ef] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <h2 className="font-display text-2xl font-medium md:text-3xl">{p.staysHeading}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {p.stays.map((s) => (
              <div key={s.type} className="rounded-2xl border border-ink/10 bg-white p-6 flex flex-col gap-2">
                <span className="font-display text-xl font-semibold text-ink">{s.type}</span>
                <span className="text-sm font-medium text-bronze">{s.nights}</span>
                <span className="text-sm text-ink/70">{s.note}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-ink/60 italic">{p.note}</p>
        </div>
      </section>

      <PageCta t={t} />
    </PageShell>
  );
}
