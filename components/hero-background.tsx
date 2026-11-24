import { getImageProps } from "next/image";
import desktop from "@/assets/hero-desktop.jpg";
import mobile from "@/assets/hero-mobile.jpg";

/**
 * Full-screen luxury background photo.
 * Landscape screens get hero-desktop.jpg (16:9), portrait screens get hero-mobile.jpg (9:16).
 * Enhanced with multi-layer deep ocean & vignette gradients for maximum text readability and luxury feel.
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
    <div className="fixed inset-0 -z-10 overflow-hidden select-none pointer-events-none">
      <picture>
        <source media="(min-aspect-ratio: 1/1)" srcSet={desktopSrcSet} sizes="100vw" />
        <img
          {...rest}
          srcSet={mobileSrcSet}
          alt={alt}
          className="size-full object-cover object-center md:object-[68%_45%] rtl:-scale-x-100 scale-[1.03] transform-gpu"
        />
      </picture>
      {/* Luxury deep ocean vignette & light diffusion for high contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/45 to-slate-950/85" />
      <div className="absolute inset-0 bg-radial-[at_top] from-sky-400/20 via-transparent to-slate-950/60" />
    </div>
  );
}
