"use client";

import { useLocale } from "next-intl";
import { useTransition, useState, useRef, useEffect } from "react";
import { usePathname, useRouter } from "@/lib/i18n/routing";
import { routing, type Locale, localeLabel } from "@/lib/i18n/routing";

export function LocaleSwitcher({ compact = false }: { compact?: boolean }) {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  function change(next: Locale) {
    setOpen(false);
    if (next === locale) return;
    startTransition(() => {
      router.replace(pathname, { locale: next });
    });
  }

  return (
    <div ref={ref} className="relative inline-block text-left">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`caps-sm inline-flex items-center gap-2 text-ink-900/70 transition-colors duration-500 hover:text-brass-300 ${
          isPending ? "opacity-60" : ""
        }`}
      >
        <span>{compact ? locale.toUpperCase() : localeLabel[locale]}</span>
        <span
          aria-hidden="true"
          className="block h-[1px] w-3 bg-brass-300"
        />
      </button>
      {open && (
        <div
          role="listbox"
          className="absolute right-0 mt-3 min-w-[9rem] border border-brass-300/40 bg-parchment-50 py-2 shadow-[0_8px_24px_-12px_rgba(20,30,60,0.25)]"
        >
          {routing.locales.map((l) => {
            const active = l === locale;
            return (
              <button
                key={l}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => change(l)}
                className={`block w-full px-4 py-2 text-left font-serif text-[0.95rem] transition-colors duration-300 ${
                  active
                    ? "text-brass-300"
                    : "text-ink-900 hover:text-brass-300"
                }`}
              >
                {localeLabel[l]}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
