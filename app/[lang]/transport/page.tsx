import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageCta, PageShell } from "@/components/page-shell";
import { getDictionary } from "@/lib/dictionaries";
import { hasLocale, localeInfo, locales } from "@/lib/i18n";

const alternates = Object.fromEntries(
  locales.map((l) => [localeInfo[l].htmlLang, `/${l}/transport`]),
);

const serviceIconPaths: Record<string, string> = {
  plane: "M17.8 19.2 16 11l3.5-3.5C21 6 21 4 19.5 2.5S18 2 16.5 3.5L13 7 4.8 5.2 3.3 6.7l3.1 2.4L4 11.5 2 10l-1.5 1.5L5 15l3.5 3.5L12 22l1.5-1.5-1.5-2 2.1-2.1 2.4 3.1zM8 10l-.3.3-.8-.8.3-.3z",
  hotel: "M3 10.5 12 4l9 6.5M5 9v11h14V9M10 20v-5h4v5",
  wind: "M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2M9.6 4.4A2 2 0 1 1 11 8H2M12.6 19.4A2 2 0 1 0 14 16H2",
  map: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0zM15 5v14M9 3v14",
  moon: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",
};

export async function generateMetadata({ params }: PageProps<"/[lang]/transport">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = await getDictionary(lang);
  const p = t.pages.transport;
  return {
    title: p.metaTitle,
    description: p.metaDesc,
    alternates: { canonical: `/${lang}/transport`, languages: { ...alternates, "x-default": "/en/transport" } },
  };
}

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function TransportPage({ params }: PageProps<"/[lang]/transport">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);
  const p = t.pages.transport;

  return (
    <PageShell lang={lang} t={t} activePage="transport">
      {/* HERO */}
      <section className="border-b border-ink/8 bg-gradient-to-br from-[#edf5f0] to-[#d8ede0] py-20 md:py-28">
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
              src="/images/services/transport.webp"
              alt=""
              aria-hidden="true"
              className="hidden w-full max-w-lg rounded-2xl shadow-lg md:block md:order-first"
            />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <h2 className="font-display text-2xl font-medium md:text-3xl">{p.servicesHeading}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {p.services.map((s) => (
              <div key={s.name} className="flex items-start gap-4 rounded-2xl border border-ink/10 bg-white p-6">
                <div className="size-10 shrink-0 rounded-full bg-bronze/10 grid place-items-center">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="size-5 text-bronze" aria-hidden>
                    <path d={serviceIconPaths[s.icon] ?? serviceIconPaths.map} />
                  </svg>
                </div>
                <div>
                  <span className="block font-medium text-ink">{s.name}</span>
                  <span className="block text-sm text-ink/60">{s.detail}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FLEET */}
      <section className="bg-[#f7f4ef] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <h2 className="font-display text-2xl font-medium md:text-3xl">{p.fleetHeading}</h2>
          <div className="mt-6 overflow-hidden rounded-2xl border border-ink/10">
            <table className="w-full text-sm">
              <tbody>
                {p.fleet.map((f, i) => (
                  <tr key={f.vehicle} className={i % 2 === 0 ? "bg-white" : "bg-[#f7f4ef]"}>
                    <td className="px-6 py-4 font-medium text-ink">{f.vehicle}</td>
                    <td className="px-6 py-4 text-ink/60">{f.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-ink/60 italic">{p.note}</p>
        </div>
      </section>

      <PageCta t={t} />
    </PageShell>
  );
}
