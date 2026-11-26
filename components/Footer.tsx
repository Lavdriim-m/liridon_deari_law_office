"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/routing";
import { LogoMark } from "./LogoMark";

const romanYear = (y: number) => {
  const map: [number, string][] = [
    [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"],
    [100, "C"], [90, "XC"], [50, "L"], [40, "XL"],
    [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
  ];
  let n = y;
  let out = "";
  for (const [v, s] of map) {
    while (n >= v) {
      out += s;
      n -= v;
    }
  }
  return out;
};

export function Footer() {
  const t = useTranslations();
  const tCard = useTranslations("contact.card");
  const tFooter = useTranslations("footer");
  const tSections = useTranslations("footer.sections");
  const locale = useLocale();
  const year = new Date().getFullYear();

  const nav = [
    { href: "/", label: t("nav.home") },
    { href: "/services", label: t("nav.services") },
    { href: "/about", label: t("nav.about") },
    { href: "/biography", label: t("nav.biography") },
    { href: "/contact", label: t("nav.contact") },
  ];

  return (
    <footer className="relative bg-ink-900 text-bone-100" data-ground="ink">
      <span aria-hidden="true" className="block h-px w-full bg-gold-300/50" />
      <div className="mx-auto max-w-edition px-6 py-20 md:px-10 md:py-24">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <Link
              href="/"
              className="group flex items-center gap-5"
              aria-label={t("meta.siteName")}
            >
              <LogoMark size={88} />
              <span className="flex flex-col">
                <span className="font-display text-[1.65rem] leading-[1.05]">
                  {t("meta.siteName")}
                </span>
                <span className="caps-sm mt-[0.45rem] text-gold-200">
                  {tFooter("officeLabel")} · {t("meta.cityShort")}
                </span>
              </span>
            </Link>
            <p className="mt-7 max-w-[34ch] font-serif text-[0.95rem] leading-[1.7] text-bone-100/70">
              {tFooter("addressLine")}
            </p>
          </div>

          <div className="md:col-span-3 md:col-start-6">
            <p className="caps-sm text-gold-200">{tSections("navigate")}</p>
            <ul className="mt-6 space-y-3 font-display text-[1.125rem]">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-draw text-bone-100 hover:text-gold-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <p className="caps-sm text-gold-200">{tSections("contact")}</p>
            <dl className="mt-6 space-y-5 font-serif text-[0.95rem]">
              <div>
                <dt className="caps-sm text-bone-100/55">
                  {tCard("phoneLabel")}
                </dt>
                <dd className="mt-[0.35rem]">
                  <a
                    href={`tel:${tCard("phone").replace(/\s/g, "")}`}
                    className="link-draw"
                  >
                    {tCard("phone")}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="caps-sm text-bone-100/55">
                  {tCard("emailLabel")}
                </dt>
                <dd className="mt-[0.35rem]">
                  <a
                    href={`mailto:${tCard("email")}`}
                    className="link-draw break-all"
                  >
                    {tCard("email")}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="caps-sm text-bone-100/55">
                  {tCard("hoursLabel")}
                </dt>
                <dd className="mt-[0.35rem] text-bone-100/85">
                  {tCard("hoursWeekdays")}
                </dd>
                <dd className="text-bone-100/70">{tCard("hoursSaturday")}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-20 flex flex-col-reverse items-start justify-between gap-6 border-t border-gold-300/20 pt-8 md:flex-row md:items-center">
          <p className="caps-sm text-bone-100/55">
            {tFooter("colophon", { year })}
          </p>
          <p className="caps-sm text-bone-100/55">
            {locale.toUpperCase()} · {romanYear(year)}
          </p>
        </div>
      </div>
    </footer>
  );
}
