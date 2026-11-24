import { getImageProps } from "next/image";
import desktop from "@/assets/hero-desktop.jpg";
import mobile from "@/assets/hero-mobile.jpg";

/**
 * Full-screen luxury background photo with cinematic gradient overlays.
 * Ensures the photo is gorgeous while guaranteeing 100% contrast & legibility for all text and cards.
 */
export function HeroBackground({ alt }: { alt: string }) {
  const common = { alt, sizes: "100vw", quality: 85 };

  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({ ...common, src: desktop });

  const {
    props: { srcSet: mobileSrcSet, ...rest },
  } = getImageProps({ ...common, src: mobile, loading: "eager", fetchPriority: "high" });

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none">
      <picture>
        <source media="(min-aspect-ratio: 1/1)" srcSet={desktopSrcSet} sizes="100vw" />
        <img
          {...rest}
          srcSet={mobileSrcSet}
          alt={alt}
          className="size-full object-cover object-center md:object-[68%_40%] rtl:-scale-x-100 scale-[1.03] transition-transform duration-1000"
        />
      </picture>
      
      {/* Multi-layer luxury ocean and dark vignette overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/50 to-slate-950/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/40 to-slate-950/80 rtl:from-slate-950/80 rtl:via-slate-950/40 rtl:to-slate-950/85" />
    </div>
  );
}
