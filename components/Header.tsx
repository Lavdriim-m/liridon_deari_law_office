"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "motion/react";
import { Link, usePathname } from "@/lib/i18n/routing";
import { LogoMark } from "./LogoMark";
import { LocaleSwitcher } from "./LocaleSwitcher";

export function Header() {
  const t = useTranslations();
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const nav = [
    { href: "/", label: t("nav.home") },
    { href: "/services", label: t("nav.services") },
    { href: "/about", label: t("nav.about") },
    { href: "/biography", label: t("nav.biography") },
    { href: "/contact", label: t("nav.contact") },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-40 bg-ink-900 text-bone-100 transition-shadow duration-500 ease-quill ${
        scrolled ? "shadow-[0_18px_40px_-28px_rgba(0,0,0,0.9)]" : ""
      }`}
      data-ground="ink"
    >
      <div className="relative mx-auto flex max-w-edition items-center justify-between gap-6 px-6 py-3 md:px-10 md:py-4">
        <Link
          href="/"
          className="group flex items-center gap-4"
          aria-label={t("meta.siteName")}
          onClick={() => setOpen(false)}
        >
          <LogoMark size={44} />
          <span className="hidden flex-col leading-none md:flex">
            <span className="font-display text-[1.1rem] tracking-[-0.01em]">
              {t("meta.siteName")}
            </span>
            <span className="caps-sm mt-[0.35rem] text-gold-200">
              {t("meta.officeLabel")} · {t("meta.cityShort")}
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label={t("nav.home")}
        >
          {nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`caps transition-colors duration-500 ease-quill ${
                  active
                    ? "text-gold-200"
                    : "text-bone-100/85 hover:text-gold-200"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <span aria-hidden="true" className="h-4 w-px bg-gold-300/40" />
          <LocaleSwitcher />
        </nav>

        <button
          type="button"
          aria-label={open ? t("nav.closeMenu") : t("nav.openMenu")}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="relative inline-flex h-10 w-10 items-center justify-center lg:hidden"
        >
          <span
            aria-hidden="true"
            className={`absolute left-2 right-2 h-px bg-bone-100 transition-transform duration-500 ease-quill ${
              open ? "translate-y-0 rotate-45" : "-translate-y-[5px]"
            }`}
          />
          <span
            aria-hidden="true"
            className={`absolute left-2 right-2 h-px bg-bone-100 transition-transform duration-500 ease-quill ${
              open ? "translate-y-0 -rotate-45" : "translate-y-[5px]"
            }`}
          />
        </button>
      </div>
      <span
        aria-hidden="true"
        className="block h-px w-full bg-gold-300/50"
      />

      {/* Mobile overlay */}
      <motion.div
        initial={false}
        animate={{
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
        }}
        transition={{
          duration: prefersReduced ? 0 : 0.5,
          ease: [0.19, 1, 0.22, 1],
        }}
        className="fixed inset-x-0 bottom-0 top-[66px] z-30 overflow-y-auto bg-ink-900 lg:hidden"
      >
        <nav className="mx-auto flex max-w-edition flex-col gap-0 px-6 py-6">
          {nav.map((item, i) => (
            <motion.div
              key={item.href}
              initial={false}
              animate={{
                opacity: open ? 1 : 0,
                y: open ? 0 : 16,
              }}
              transition={{
                duration: prefersReduced ? 0 : 0.6,
                ease: [0.19, 1, 0.22, 1],
                delay: open ? 0.1 + i * 0.05 : 0,
              }}
            >
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block border-b border-gold-300/15 py-5 font-display text-[2rem] leading-none transition-colors duration-500 ease-quill ${
                  isActive(item.href)
                    ? "text-gold-200"
                    : "text-bone-100 hover:text-gold-200"
                }`}
              >
                {item.label}
              </Link>
            </motion.div>
          ))}
          <motion.div
            initial={false}
            animate={{ opacity: open ? 1 : 0 }}
            transition={{
              duration: prefersReduced ? 0 : 0.5,
              ease: [0.19, 1, 0.22, 1],
              delay: open ? 0.35 : 0,
            }}
            className="mt-10"
          >
            <p className="caps-sm mb-3 text-bone-100/55">
              {t("nav.language")}
            </p>
            <LocaleSwitcher mobile />
          </motion.div>
        </nav>
      </motion.div>
    </header>
  );
}
