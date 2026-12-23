import type { Metadata, Viewport } from "next";
import { Alexandria, Cormorant_Garamond, Jost } from "next/font/google";
import { notFound } from "next/navigation";
import { ConfirmContact } from "@/components/confirm-contact";
import { getDictionary } from "@/lib/dictionaries";
import { hasLocale, localeInfo, locales } from "@/lib/i18n";
import { site } from "@/lib/site";
import "../globals.css";

// Jost: Latin + Cyrillic (English, Italian, Russian, and the brand text everywhere)
const jost = Jost({
  subsets: ["latin", "cyrillic"],
  variable: "--font-jost",
  display: "swap",
});

// Alexandria: all Arabic text, headlines included. Not preloaded, so other languages never download it.
const alexandria = Alexandria({
  subsets: ["arabic"],
  variable: "--font-alexandria",
  display: "swap",
  preload: false,
});

// Cormorant Garamond: headlines (Latin + Cyrillic)
const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
};

export const viewport: Viewport = {
  themeColor: "#fbf8f3",
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const t = await getDictionary(lang);
  const { htmlLang, dir } = localeInfo[lang];

  return (
    <html
      lang={htmlLang}
      dir={dir}
      className={`${jost.variable} ${alexandria.variable} ${cormorant.variable} antialiased`}
    >
      <body>
        {children}
        <ConfirmContact t={t.confirm} />
      </body>
    </html>
  );
}
