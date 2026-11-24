import { getImageProps } from "next/image";
import desktop from "@/assets/hero-desktop.jpg";
import mobile from "@/assets/hero-mobile.jpg";

/**
 * Hero photo that fills its (relative) parent section.
 * A soft light wash on the text side keeps dark headline text readable
 * while the photo stays bright and sunny.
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
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none select-none">
      <picture>
        <source media="(min-aspect-ratio: 1/1)" srcSet={desktopSrcSet} sizes="100vw" />
        <img
          {...rest}
          srcSet={mobileSrcSet}
          alt={alt}
          className="size-full object-cover object-[50%_30%] md:object-[70%_40%] rtl:-scale-x-100"
        />
      </picture>

      {/* Light wash behind the centered headline */}
      <div className="absolute inset-0 hidden md:block bg-[radial-gradient(ellipse_60%_55%_at_50%_42%,rgb(251_248_243/0.85),rgb(251_248_243/0.45)_60%,transparent_100%)]" />
      <div className="absolute inset-0 hidden md:block bg-linear-to-b from-shell/50 via-transparent via-40% to-transparent" />
      {/* Mobile: wash from the top, where the text sits on the sky */}
      <div className="absolute inset-0 md:hidden bg-linear-to-b from-shell/75 via-shell/30 via-40% to-transparent to-60%" />
      {/* Blend the beach into the page below */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-shell to-transparent" />
    </div>
  );
}
