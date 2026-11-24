"use client";

import { useEffect } from "react";

/**
 * Touch screens have no hover, so text that appears on hover would never show.
 * Elements marked with `data-reveal` get a `data-open` attribute when tapped
 * (styled with `group-data-[open]:` in the page).
 * - Links: the first tap reveals the text, the second tap follows the link.
 * - Mouse clicks and keyboard are unchanged (hover / focus already reveal).
 * Tapping anywhere else closes what is open.
 */
export function TapToReveal() {
  useEffect(() => {
    let lastPointer = "mouse";

    const onPointerDown = (e: PointerEvent) => {
      lastPointer = e.pointerType;
    };
    const onKeyDown = () => {
      lastPointer = "keyboard";
    };
    const onClick = (e: MouseEvent) => {
      const target = (e.target as Element | null)?.closest<HTMLElement>("[data-reveal]") ?? null;

      document.querySelectorAll<HTMLElement>("[data-reveal][data-open]").forEach((el) => {
        if (el !== target) el.removeAttribute("data-open");
      });

      if (!target || target.hasAttribute("data-open")) return;

      const isTouch = lastPointer === "touch" || lastPointer === "pen";
      if (target.tagName === "A") {
        if (!isTouch) return;
        e.preventDefault();
      }
      target.setAttribute("data-open", "");
    };

    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown, true);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown, true);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
