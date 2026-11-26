"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/routing";
import { LogoMark } from "./LogoMark";
import { WordReveal } from "./WordReveal";

export function HomeHero() {
  const t = useTranslations("home");
  const tContact = useTranslations("contact.card");
  const tMeta = useTranslations("meta");
  const prefersReduced = useReducedMotion();

  const today = new Date();
  const dateStamp = new Intl.DateTimeFormat("en-GB", {
    year: "numeric",
    month: "short",
  })
    .format(today)
    .toUpperCase();

  return (
    <section
      className="relative overflow-hidden bg-ink-900 pb-24 pt-10 text-bone-100 md:pb-32 md:pt-14"
      data-ground="ink"
    >
      <div className="relative mx-auto max-w-edition px-6 md:px-10">
        {/* Masthead stripe */}
        <motion.div
          initial={prefersReduced ? {} : { opacity: 0, y: -8 }}
          animate={prefersReduced ? {} : { opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1], delay: 0.1 }}
          className="relative grid grid-cols-2 items-center gap-6 border-t border-b border-gold-300/40 py-3 md:grid-cols-3"
        >
          <p className="caps-sm text-bone-100/75">
            {tMeta("officeLabel")} · {tMeta("cityShort")}
          </p>
          <p className="caps-sm hidden text-center text-gold-200 md:block">
            Numri · N° 001
          </p>
          <p className="caps-sm text-right text-bone-100/75">
            {dateStamp}
          </p>
        </motion.div>

        {/* Main composition */}
        <div className="relative mt-16 grid grid-cols-1 gap-y-14 md:mt-24 md:grid-cols-12 md:gap-y-20">
          {/* Logo plate */}
          <motion.div
            initial={prefersReduced ? {} : { opacity: 0, scale: 0.92 }}
            animate={prefersReduced ? {} : { opacity: 1, scale: 1 }}
            transition={{
              duration: 1.1,
              ease: [0.19, 1, 0.22, 1],
              delay: 0.2,
            }}
            className="md:col-span-3"
          >
            <div className="hidden md:block">
              <LogoMark size={176} />
            </div>
            <div className="md:hidden">
              <LogoMark size={96} />
            </div>
          </motion.div>

          {/* Display name block */}
          <div className="md:col-span-9 md:pl-4 lg:pl-10">
            <p className="caps-sm mb-6 text-gold-200">{t("eyebrow")}</p>
            <WordReveal
              as="h1"
              text={t("name")}
              className="font-display text-[clamp(3.75rem,11vw,9.5rem)] leading-[0.95] tracking-[-0.015em] text-bone-100"
              stagger={0.08}
              delay={0.15}
              duration={0.8}
            />
            <motion.div
              initial={prefersReduced ? {} : { scaleX: 0 }}
              animate={prefersReduced ? {} : { scaleX: 1 }}
              transition={{
                duration: 1.4,
                ease: [0.19, 1, 0.22, 1],
                delay: 0.9,
              }}
              className="mt-8 h-px w-full origin-left bg-gold-300/65 md:w-[72%]"
            />
          </div>

          {/* Lede + CTAs */}
          <div className="md:col-span-7 md:col-start-6">
            <motion.p
              initial={prefersReduced ? {} : { opacity: 0, y: 24 }}
              animate={prefersReduced ? {} : { opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                ease: [0.19, 1, 0.22, 1],
                delay: 1.05,
              }}
              className="max-w-[48ch] font-serif text-[1.1rem] leading-[1.7] text-bone-100/80 md:text-[1.2rem]"
            >
              {t("lede")}
            </motion.p>

            <motion.div
              initial={prefersReduced ? {} : { opacity: 0, y: 12 }}
              animate={prefersReduced ? {} : { opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                ease: [0.19, 1, 0.22, 1],
                delay: 1.2,
              }}
              className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4"
            >
              <Link
                href="/services"
                className="caps-lg link-rule inline-flex items-center gap-3 text-bone-100"
              >
                <span>{t("cta.services")}</span>
                <span aria-hidden="true" className="inline-block transition-transform duration-500 ease-quill group-hover:translate-x-1">
                  →
                </span>
              </Link>
              <Link
                href="/contact"
                className="caps-lg link-rule inline-flex items-center gap-3 text-bone-100"
              >
                <span>{t("cta.contact")}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </motion.div>
          </div>

          {/* Metadata gutter block (right) — desktop only */}
          <div className="hidden md:col-span-1 md:col-start-12 md:block">
            <motion.div
              initial={prefersReduced ? {} : { opacity: 0 }}
              animate={prefersReduced ? {} : { opacity: 1 }}
              transition={{
                duration: 1,
                ease: [0.19, 1, 0.22, 1],
                delay: 1.35,
              }}
              className="flex h-full flex-col items-end justify-end gap-6 pb-2"
            >
              <span className="caps-vertical text-gold-200/90">
                01 — {t("eyebrow")}
              </span>
            </motion.div>
          </div>
        </div>

        {/* Bottom contact strip */}
        <motion.div
          initial={prefersReduced ? {} : { opacity: 0, y: 16 }}
          animate={prefersReduced ? {} : { opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.19, 1, 0.22, 1], delay: 1.4 }}
          className="mt-20 grid grid-cols-1 gap-6 border-t border-gold-300/30 pt-8 md:mt-28 md:grid-cols-12"
        >
          <div className="md:col-span-4">
            <p className="caps-sm text-bone-100/55">
              {tContact("addressLabel")}
            </p>
            <p className="mt-2 font-serif text-[0.98rem] leading-[1.6] text-bone-100/85">
              {tContact("addressLine1")}
              <br />
              {tContact("addressLine2")}
              <br />
              {tContact("addressLine3")}
            </p>
          </div>
          <div className="md:col-span-3">
            <p className="caps-sm text-bone-100/55">{tContact("phoneLabel")}</p>
            <p className="mt-2 font-serif text-[0.98rem] text-bone-100/90">
              <a
                href={`tel:${tContact("phone").replace(/\s/g, "")}`}
                className="link-draw"
              >
                {tContact("phone")}
              </a>
            </p>
          </div>
          <div className="md:col-span-3">
            <p className="caps-sm text-bone-100/55">{tContact("emailLabel")}</p>
            <p className="mt-2 break-all font-serif text-[0.98rem] text-bone-100/90">
              <a
                href={`mailto:${tContact("email")}`}
                className="link-draw"
              >
                {tContact("email")}
              </a>
            </p>
          </div>
          <div className="md:col-span-2 md:text-right">
            <p className="caps-sm text-bone-100/55">
              {tContact("hoursLabel")}
            </p>
            <p className="mt-2 font-serif text-[0.95rem] text-bone-100/85">
              {tContact("hoursWeekdays")}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
