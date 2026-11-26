"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/lib/i18n/routing";
import { LogoMark } from "./LogoMark";
import { LocaleSwitcher } from "./LocaleSwitcher";

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const items = [
    { href: "/", label: t("home") },
    { href: "/services", label: t("services") },
    { href: "/about", label: t("about") },
    { href: "/biography", label: t("biography") },
    { href: "/contact", label: t("contact") },
  ];

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-parchment-50 focus:px-4 focus:py-2 focus:text-ink-900"
      >
        {t("skipToContent")}
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-700 ${
          scrolled
            ? "border-b border-brass-300/20 bg-parchment-100/85 backdrop-blur-[2px]"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-6 py-4 md:px-10 md:py-5">
          <Link
            href="/"
            className="group flex items-center gap-3"
            aria-label={t("home")}
          >
            <LogoMark size={44} priority />
            <span className="hidden md:block">
              <span className="block font-display text-[1.25rem] leading-[1] text-ink-900">
                Liridon Deari
              </span>
              <span className="caps-sm mt-[0.35rem] block text-brass-300">
                Zyra e Avokatisë
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {items.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`caps-sm relative transition-colors duration-500 ${
                    isActive
                      ? "text-brass-300"
                      : "text-ink-900/80 hover:text-ink-900"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-2 left-0 right-0 h-[1px] bg-brass-300"
                    />
                  )}
                </Link>
              );
            })}
            <span
              aria-hidden="true"
              className="block h-4 w-px bg-brass-300/40"
            />
            <LocaleSwitcher compact />
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="caps-sm flex items-center gap-2 text-ink-900 md:hidden"
            aria-expanded={open}
            aria-label={open ? t("closeMenu") : t("openMenu")}
          >
            <span className="flex h-4 w-5 flex-col justify-between">
              <span
                className={`block h-[1px] bg-ink-900 transition-transform duration-500 ease-quill ${
                  open ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[1px] bg-ink-900 transition-opacity duration-300 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-[1px] bg-ink-900 transition-transform duration-500 ease-quill ${
                  open ? "-translate-y-[6px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-30 flex flex-col bg-parchment-100 transition-all duration-700 ease-quill md:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="flex-1 overflow-y-auto px-8 pb-10 pt-28">
          <nav className="flex flex-col gap-6">
            {items.map((item, i) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group block font-display text-[2.25rem] leading-[1] transition-transform duration-500 ease-quill ${
                    open ? "translate-y-0" : "translate-y-6"
                  } ${isActive ? "text-brass-300" : "text-ink-900"}`}
                  style={{ transitionDelay: open ? `${i * 70 + 150}ms` : "0ms" }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-12 border-t border-brass-300/30 pt-6">
            <p className="caps-sm mb-3 text-brass-300">{t("language")}</p>
            <LocaleSwitcher />
          </div>
        </div>
      </div>
    </>
  );
}
