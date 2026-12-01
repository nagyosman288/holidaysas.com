"use client";

import { usePathname } from "next/navigation";
import { localeInfo, locales, type Locale } from "@/lib/i18n";
import { FlagIcon } from "@/components/flag-icon";

export function LanguageSwitcher({ current, label }: { current: Locale; label: string }) {
  const pathname = usePathname();
  // Strip the leading locale segment and keep everything after it
  // e.g. "/en/kite-school" → "/kite-school", "/ar" → ""
  const segments = pathname.split("/");
  segments[1] = "LANG";
  const pathSuffix = segments.slice(1).join("/").replace("LANG", "");

  return (
    <nav aria-label={label}>
      <ul className="flex items-center gap-0.5">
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
                className={`relative block overflow-hidden rounded-sm transition-all duration-200 ${
                  active
                    ? "ring-2 ring-bronze ring-offset-1 ring-offset-shell"
                    : "opacity-45 hover:opacity-100"
                }`}
              >
                <span className="block h-[14px] w-[21px]">
                  <FlagIcon locale={code} />
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
