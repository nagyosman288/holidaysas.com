import { localeInfo, locales, type Locale } from "@/lib/i18n";

export function LanguageSwitcher({ current, label }: { current: Locale; label: string }) {
  return (
    <nav aria-label={label}>
      <ul className="flex items-center gap-0.5 rounded-full bg-white/35 p-1 shadow-sm ring-1 ring-white/60 backdrop-blur-md">
        {locales.map((code) => {
          const info = localeInfo[code];
          const active = code === current;
          return (
            <li key={code}>
              {/* Plain <a>: switching language reloads the page so <html lang/dir> update */}
              <a
                href={`/${code}`}
                hrefLang={info.htmlLang}
                lang={info.htmlLang}
                dir={info.dir}
                aria-label={info.name}
                aria-current={active ? "page" : undefined}
                className={`block rounded-full px-3 py-1.5 text-sm leading-none font-medium transition-colors md:px-3.5 md:py-2 ${
                  active
                    ? "bg-white text-sea-deep shadow-sm"
                    : "text-navy hover:bg-white/55 focus-visible:bg-white/55"
                }`}
              >
                <span className="md:hidden">{info.short}</span>
                <span className="hidden md:inline">{info.name}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
