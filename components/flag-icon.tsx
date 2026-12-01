import type { Locale } from "@/lib/i18n";

function UK() {
  return (
    <svg viewBox="0 0 60 36" aria-hidden>
      <rect width="60" height="36" fill="#012169"/>
      {/* White saltire */}
      <line x1="0" y1="0" x2="60" y2="36" stroke="#fff" strokeWidth="8"/>
      <line x1="60" y1="0" x2="0" y2="36" stroke="#fff" strokeWidth="8"/>
      {/* Red saltire */}
      <line x1="0" y1="0" x2="60" y2="36" stroke="#C8102E" strokeWidth="5"/>
      <line x1="60" y1="0" x2="0" y2="36" stroke="#C8102E" strokeWidth="5"/>
      {/* White cross */}
      <rect x="24" y="0" width="12" height="36" fill="#fff"/>
      <rect x="0" y="14" width="60" height="8" fill="#fff"/>
      {/* Red cross */}
      <rect x="27" y="0" width="6" height="36" fill="#C8102E"/>
      <rect x="0" y="16" width="60" height="4" fill="#C8102E"/>
    </svg>
  );
}

function Italy() {
  return (
    <svg viewBox="0 0 3 2" aria-hidden>
      <rect width="1" height="2" fill="#009246"/>
      <rect x="1" width="1" height="2" fill="#fff"/>
      <rect x="2" width="1" height="2" fill="#CE2B37"/>
    </svg>
  );
}

function Russia() {
  return (
    <svg viewBox="0 0 3 2" aria-hidden>
      <rect width="3" height="0.667" fill="#fff"/>
      <rect y="0.667" width="3" height="0.667" fill="#0039A6"/>
      <rect y="1.334" width="3" height="0.666" fill="#D52B1E"/>
    </svg>
  );
}

function SaudiArabia() {
  return (
    <svg viewBox="0 0 30 20" aria-hidden>
      <rect width="30" height="20" fill="#006C35"/>
      {/* Shahada — simplified as decorative white bands */}
      <rect x="3" y="4" width="24" height="1.2" rx="0.5" fill="#fff"/>
      <rect x="5" y="6.2" width="20" height="0.8" rx="0.4" fill="#fff"/>
      <rect x="8" y="7.7" width="14" height="0.7" rx="0.3" fill="#fff"/>
      {/* Sword — blade points left, hilt right */}
      <path d="M25,12.5 L7,12.2 L4.5,11.2 L7,10.8 L25,11.2 L26.5,10 L28.5,11.5 L26.5,13 Z" fill="#fff"/>
    </svg>
  );
}

function China() {
  /* Pre-computed 5-pointed star polygon points (cx, cy, r_outer, r_inner) */
  const L = "7.5,1.5 8.38,3.79 10.83,3.92 8.93,5.46 9.56,7.83 7.5,6.5 5.44,7.83 6.07,5.46 4.17,3.92 6.62,3.79";
  const S1 = "11.5,0.6 11.85,1.52 12.83,1.57 12.07,2.19 12.32,3.13 11.5,2.6 10.68,3.13 10.93,2.19 10.17,1.57 11.15,1.52";
  const S2 = "14,2.1 14.35,3.02 15.33,3.07 14.57,3.69 14.82,4.63 14,4.1 13.18,4.63 13.43,3.69 12.67,3.07 13.65,3.02";
  const S3 = "14,6.1 14.35,7.02 15.33,7.07 14.57,7.69 14.82,8.63 14,8.1 13.18,8.63 13.43,7.69 12.67,7.07 13.65,7.02";
  const S4 = "11.5,8.6 11.85,9.52 12.83,9.57 12.07,10.19 12.32,11.13 11.5,10.6 10.68,11.13 10.93,10.19 10.17,9.57 11.15,9.52";
  return (
    <svg viewBox="0 0 30 20" aria-hidden>
      <rect width="30" height="20" fill="#DE2910"/>
      <polygon points={L} fill="#FFDE00"/>
      <polygon points={S1} fill="#FFDE00"/>
      <polygon points={S2} fill="#FFDE00"/>
      <polygon points={S3} fill="#FFDE00"/>
      <polygon points={S4} fill="#FFDE00"/>
    </svg>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const FLAGS: Record<Locale, () => any> = {
  en: UK,
  it: Italy,
  ru: Russia,
  ar: SaudiArabia,
  zh: China,
};

export function FlagIcon({ locale }: { locale: Locale }) {
  const Flag = FLAGS[locale];
  return <Flag />;
}
