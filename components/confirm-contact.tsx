"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/lib/dictionaries";

type Pending = { href: string; kind: "whatsApp" | "email" };

/**
 * Asks for confirmation before any WhatsApp or e-mail link on the page opens.
 * Listens on `window`, so it runs after TapToReveal's `document` listener: the first
 * touch on an icon (which only reveals its text) is already cancelled and is skipped here.
 */
export function ConfirmContact({ t }: { t: Dictionary["confirm"] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [pending, setPending] = useState<Pending>({ href: "", kind: "whatsApp" });

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>("a[href]");
      if (!link || dialog.current?.contains(link)) return;

      const isEmail = link.protocol === "mailto:";
      if (!isEmail && link.hostname !== "wa.me") return;

      e.preventDefault();
      setPending({ href: link.href, kind: isEmail ? "email" : "whatsApp" });
      dialog.current?.showModal();
    };
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, []);

  const close = () => dialog.current?.close();
  const button = "rounded-full px-5 py-2.5 text-sm font-medium transition-colors";

  return (
    <dialog
      ref={dialog}
      aria-labelledby="confirm-contact-title"
      onClick={(e) => e.target === e.currentTarget && close()}
      className="m-auto w-[min(22rem,calc(100vw-2.5rem))] rounded-3xl bg-shell p-0 text-ink shadow-2xl backdrop:bg-ink/50 backdrop:backdrop-blur-sm"
    >
      <div className="p-6 text-center">
        <p id="confirm-contact-title" className="text-lg font-medium">
          {t[pending.kind]}
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <button type="button" onClick={close} className={`${button} border border-ink/20 hover:bg-ink/5`}>
            {t.cancel}
          </button>
          <a
            href={pending.href || undefined}
            {...(pending.kind === "whatsApp" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            onClick={close}
            className={`${button} bg-ink text-shell hover:bg-ink-soft`}
          >
            {t.continue}
          </a>
        </div>
      </div>
    </dialog>
  );
}
