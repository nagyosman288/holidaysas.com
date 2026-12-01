import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageCta, PageShell } from "@/components/page-shell";
import { getDictionary } from "@/lib/dictionaries";
import { hasLocale, localeInfo, locales } from "@/lib/i18n";

const alternates = Object.fromEntries(
  locales.map((l) => [localeInfo[l].htmlLang, `/${l}/rent`]),
);

export async function generateMetadata({ params }: PageProps<"/[lang]/rent">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = await getDictionary(lang);
  const p = t.pages.rent;
  return {
    title: p.metaTitle,
    description: p.metaDesc,
    alternates: { canonical: `/${lang}/rent`, languages: { ...alternates, "x-default": "/en/rent" } },
  };
}

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

type RentalItem = { model: string; price: string };

function RentalTable({ heading, items }: { heading: string; items: RentalItem[] }) {
  return (
    <div>
      <h3 className="font-display text-xl font-medium mb-4">{heading}</h3>
      <div className="overflow-hidden rounded-2xl border border-ink/10">
        <table className="w-full text-sm">
          <tbody>
            {items.map((item, i) => (
              <tr key={item.model} className={i % 2 === 0 ? "bg-white" : "bg-[#f7f4ef]"}>
                <td className="px-6 py-4 font-medium text-ink">{item.model}</td>
                <td className="px-6 py-4 text-end font-display font-bold text-ink text-[1.05rem]" dir="ltr">{item.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default async function RentPage({ params }: PageProps<"/[lang]/rent">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);
  const p = t.pages.rent;

  return (
    <PageShell lang={lang} t={t} activePage="rent">
      {/* HERO */}
      <section className="border-b border-ink/8 bg-gradient-to-br from-[#f0ede8] to-[#e2ddd4] py-20 md:py-28">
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
              src="/images/services/rent.webp"
              alt=""
              aria-hidden="true"
              className="hidden w-full max-w-lg rounded-2xl shadow-lg md:block md:order-first"
            />
          </div>
        </div>
      </section>

      {/* RENTAL TABLES */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-10 flex flex-col gap-10">
          <RentalTable heading={p.carsHeading} items={p.cars} />
          <RentalTable heading={p.scootersHeading} items={p.scooters} />
          <RentalTable heading={p.motorbikesHeading} items={p.motorbikes} />
        </div>
        <div className="mx-auto max-w-7xl px-5 md:px-10 mt-6">
          <p className="text-sm text-ink/60 italic">{p.note}</p>
        </div>
      </section>

      <PageCta t={t} />
    </PageShell>
  );
}
