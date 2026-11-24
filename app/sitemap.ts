import type { MetadataRoute } from "next";
import { localeInfo, locales } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    locales.map((l) => [localeInfo[l].htmlLang, `${site.url}/${l}`]),
  );
  return locales.map((l) => ({
    url: `${site.url}/${l}`,
    alternates: { languages },
  }));
}
