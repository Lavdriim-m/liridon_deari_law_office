"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter, routing } from "@/lib/i18n/routing";

type Props = { mobile?: boolean };

const labels: Record<string, string> = { sq: "SQ", mk: "MK", en: "EN" };

export function LocaleSwitcher({ mobile = false }: Props) {
  const locale = useLocale();
  const t = useTranslations();
  const pathname = usePathname();
  const router = useRouter();

  const size = mobile ? "caps text-[0.9rem]" : "caps-sm";

  return (
    <div
      role="group"
      aria-label={t("nav.language")}
      className="inline-flex items-center gap-2"
    >
      {routing.locales.map((loc, i) => {
        const active = loc === locale;
        return (
          <span key={loc} className="inline-flex items-center gap-2">
            <button
              type="button"
              onClick={() => router.replace(pathname, { locale: loc })}
              className={`${size} transition-colors duration-500 ease-quill ${
                active
                  ? "text-gold-200"
                  : "text-bone-100/60 hover:text-bone-100"
              }`}
              aria-current={active ? "true" : "false"}
            >
              {labels[loc]}
            </button>
            {i < routing.locales.length - 1 && (
              <span aria-hidden="true" className="text-bone-100/25">
                /
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}
