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

      {/* Light wash on the text side (start side; mirrored in RTL) */}
      <div className="absolute inset-0 hidden md:block bg-linear-to-r rtl:bg-linear-to-l from-shell/85 via-shell/45 via-45% to-transparent to-70%" />
      {/* Mobile: wash from the top, where the text sits on the sky */}
      <div className="absolute inset-0 md:hidden bg-linear-to-b from-shell/75 via-shell/30 via-40% to-transparent to-60%" />
      {/* Blend the beach into the page below */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-shell to-transparent" />
    </div>
  );
}
