"use client";

import { usePathname } from "next/navigation";
import { localeInfo, locales, type Locale } from "@/lib/i18n";

export function LanguageSwitcher({ current, label }: { current: Locale; label: string }) {
  const pathname = usePathname();
  // Strip the leading locale segment and keep everything after it
  // e.g. "/en/kite-school" → "/kite-school", "/ar" → ""
  const segments = pathname.split("/");
  segments[1] = "LANG";
  const pathSuffix = segments.slice(1).join("/").replace("LANG", "");

  return (
    <nav aria-label={label}>
      <ul className="flex items-center gap-0.5 text-[13px] font-medium tracking-wide">
        {locales.map((code) => {
          const info = localeInfo[code];
          const active = code === current;
          return (
            <li key={code}>
              <a
                href={`/${code}${pathSuffix}`}
                hrefLang={info.htmlLang}
                lang={info.htmlLang}
                dir={info.dir}
                title={info.name}
                aria-label={info.name}
                aria-current={active ? "page" : undefined}
                className={`relative block px-2 py-1.5 transition-colors duration-200 after:absolute after:inset-x-2 after:bottom-0.5 after:h-px after:origin-center after:bg-ink after:transition-transform after:duration-300 ${
                  active
                    ? "text-ink after:scale-x-100"
                    : "text-ink/55 hover:text-ink after:scale-x-0 hover:after:scale-x-100"
                }`}
              >
                {info.short}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
