// Supported languages. The first one is the default (used when nothing else matches).
export const locales = ["en", "it", "ru", "ar", "zh"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const LOCALE_COOKIE = "NEXT_LOCALE";

type LocaleInfo = {
  /** Name of the language in that language */
  name: string;
  /** Short label for small screens */
  short: string;
  /** Emoji flag */
  flag: string;
  /** Value for <html lang> and hreflang */
  htmlLang: string;
  dir: "ltr" | "rtl";
  /** Open Graph locale */
  ogLocale: string;
};

export const localeInfo: Record<Locale, LocaleInfo> = {
  en: { name: "English", short: "EN", flag: "🇬🇧", htmlLang: "en", dir: "ltr", ogLocale: "en_US" },
  it: { name: "Italiano", short: "IT", flag: "🇮🇹", htmlLang: "it", dir: "ltr", ogLocale: "it_IT" },
  ru: { name: "Русский", short: "RU", flag: "🇷🇺", htmlLang: "ru", dir: "ltr", ogLocale: "ru_RU" },
  ar: { name: "العربية", short: "AR", flag: "🇸🇦", htmlLang: "ar", dir: "rtl", ogLocale: "ar_AR" },
  zh: { name: "中文", short: "中文", flag: "🇨🇳", htmlLang: "zh-Hans", dir: "ltr", ogLocale: "zh_CN" },
};

export function hasLocale(value: string | undefined): value is Locale {
  return value !== undefined && (locales as readonly string[]).includes(value);
}
