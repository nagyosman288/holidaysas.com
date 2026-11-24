import { getImageProps } from "next/image";
import desktop from "@/assets/hero-desktop.jpg";
import mobile from "@/assets/hero-mobile.jpg";

/**
 * Full-screen background photo.
 * Landscape screens get hero-desktop.jpg (16:9), portrait screens get hero-mobile.jpg (9:16).
 * In Arabic (RTL) the photo is mirrored so the chairs move to the left and the text sits on the right.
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
    <picture>
      <source media="(min-aspect-ratio: 1/1)" srcSet={desktopSrcSet} sizes="100vw" />
      <img
        {...rest}
        srcSet={mobileSrcSet}
        alt={alt}
        className="absolute inset-0 -z-10 size-full object-cover object-center md:object-[70%_50%] rtl:-scale-x-100"
      />
    </picture>
  );
}
