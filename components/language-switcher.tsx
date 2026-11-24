import { localeInfo, locales, type Locale } from "@/lib/i18n";

const flags: Record<Locale, string> = {
  en: "🇬🇧",
  it: "🇮🇹",
  ru: "🇷🇺",
  ar: "🇪🇬",
  zh: "🇨🇳",
};

export function LanguageSwitcher({ current, label }: { current: Locale; label: string }) {
  return (
    <nav aria-label={label} className="relative z-20">
      <ul className="flex items-center gap-1 rounded-full bg-slate-900/70 p-1 shadow-lg shadow-black/30 ring-1 ring-white/15 backdrop-blur-xl">
        {locales.map((code) => {
          const info = localeInfo[code];
          const active = code === current;
          return (
            <li key={code}>
              <a
                href={`/${code}`}
                hrefLang={info.htmlLang}
                lang={info.htmlLang}
                dir={info.dir}
                aria-label={info.name}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs md:text-sm font-medium transition-all duration-200 ${
                  active
                    ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/30 ring-1 ring-white/30"
                    : "text-slate-300 hover:text-white hover:bg-white/10"
                }`}
              >
                <span className="text-xs leading-none select-none">{flags[code]}</span>
                <span className="hidden sm:inline">{info.name}</span>
                <span className="sm:hidden">{info.short}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
