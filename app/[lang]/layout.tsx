import type { Metadata, Viewport } from "next";
import { Alexandria, Jost } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, localeInfo, locales } from "@/lib/i18n";
import { site } from "@/lib/site";
import "../globals.css";

// Jost: Latin + Cyrillic (English, Italian, Russian, and the brand text everywhere)
const jost = Jost({
  subsets: ["latin", "cyrillic"],
  variable: "--font-jost",
  display: "swap",
});

// Alexandria: Arabic. Not preloaded, so other languages never download it.
const alexandria = Alexandria({
  subsets: ["arabic"],
  variable: "--font-alexandria",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
};

export const viewport: Viewport = {
  themeColor: "#5fb9ea",
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const { htmlLang, dir } = localeInfo[lang];

  return (
    <html
      lang={htmlLang}
      dir={dir}
      className={`${jost.variable} ${alexandria.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
