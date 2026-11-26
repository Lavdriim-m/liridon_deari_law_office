import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

export const routing = defineRouting({
  locales: ["sq", "mk", "en"] as const,
  defaultLocale: "sq",
  localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];

export const localeLabel: Record<Locale, string> = {
  sq: "Shqip",
  mk: "Македонски",
  en: "English",
};

export const localeHtmlLang: Record<Locale, string> = {
  sq: "sq",
  mk: "mk",
  en: "en",
};

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
