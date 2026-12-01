"use client";
import { useState, useRef, useEffect } from "react";

type NavItem = { label: string; href: string; active: boolean };

export function NavSelect({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const active = items.find((i) => i.active) ?? items[0];

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative flex-1">
      {/* Trigger */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-2 rounded-full border border-ink/15 bg-shell px-4 py-2 text-[13px] font-medium text-ink transition-colors hover:border-ink/30 hover:bg-ink/5"
        aria-expanded={open}
      >
        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-bronze shrink-0" />
          <span className="font-display text-[15px] font-semibold tracking-tight text-ink/70">Select</span>
        </span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`size-3 shrink-0 text-ink/50 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          aria-hidden
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {/* Dropdown panel */}
      <div
        className={[
          "absolute left-0 right-0 top-[calc(100%+6px)] z-50 rounded-2xl border border-ink/10 bg-shell shadow-xl ring-1 ring-ink/5 overflow-hidden",
          "transition-all duration-200 ease-out",
          open
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-2 pointer-events-none",
        ].join(" ")}
      >
        {items.map((item, i) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className={[
              "flex items-center gap-2.5 px-4 py-2.5 text-[13px] transition-colors",
              i < items.length - 1 ? "border-b border-ink/5" : "",
              item.active
                ? "font-semibold text-ink bg-ink/4"
                : "text-ink/65 hover:text-ink hover:bg-ink/5",
            ].join(" ")}
          >
            <span
              className={`size-1.5 rounded-full shrink-0 transition-colors ${
                item.active ? "bg-bronze" : "bg-ink/20"
              }`}
            />
            {item.label}
          </a>
        ))}
      </div>
    </div>
  );
}
