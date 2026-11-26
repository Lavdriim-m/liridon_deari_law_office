"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/routing";
import { LogoMark } from "./LogoMark";

export function HomeHero() {
  const t = useTranslations("home");
  const tContact = useTranslations("contact.card");
  const prefersReduced = useReducedMotion();

  const containerVariants: Variants = prefersReduced
    ? { hidden: {}, show: {} }
    : {
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.08,
            delayChildren: 0.1,
          },
        },
      };

  const itemVariants: Variants = prefersReduced
    ? { hidden: { opacity: 1, y: 0 }, show: { opacity: 1, y: 0 } }
    : {
        hidden: { opacity: 0, y: 28 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 1.1, ease: [0.19, 1, 0.22, 1] },
        },
      };

  const ruleVariants: Variants = prefersReduced
    ? { hidden: { scaleX: 1 }, show: { scaleX: 1 } }
    : {
        hidden: { scaleX: 0 },
        show: {
          scaleX: 1,
          transition: { duration: 1.6, ease: [0.19, 1, 0.22, 1], delay: 0.35 },
        },
      };

  const markVariants: Variants = prefersReduced
    ? { hidden: { opacity: 1, scale: 1 }, show: { opacity: 1, scale: 1 } }
    : {
        hidden: { opacity: 0, scale: 0.94 },
        show: {
          opacity: 1,
          scale: 1,
          transition: { duration: 1.4, ease: [0.19, 1, 0.22, 1], delay: 0.1 },
        },
      };

  return (
    <section
      className="relative mx-auto flex min-h-[92svh] max-w-[1360px] flex-col justify-between px-6 pb-16 pt-32 md:px-10 md:pb-20 md:pt-36"
      id="main"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid flex-1 grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-10"
      >
        <div className="md:col-span-8 md:col-start-2 md:pt-4">
          <motion.div
            variants={markVariants}
            className="relative flex items-center gap-6"
          >
            <LogoMark size={108} priority />
            <motion.span
              variants={ruleVariants}
              aria-hidden="true"
              className="origin-left block h-[1px] flex-1 bg-brass-300/60"
            />
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="mt-12 font-display text-[clamp(3.75rem,11vw,8.5rem)] leading-[0.92] tracking-[-0.015em] text-ink-900"
          >
            {t("name")}
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="caps mt-6 text-ink-900/60"
          >
            {t("eyebrow")}  ·  {t("mark.city")}
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="mt-12 max-w-[52ch] font-serif text-[1.15rem] leading-[1.65] text-ink-900/85 md:text-[1.25rem]"
          >
            {t("lede")}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-10"
          >
            <Link
              href="/services"
              className="caps group inline-flex items-center gap-3 text-ink-900 hover:text-brass-300"
            >
              <span className="link-underline-draw">{t("cta.services")}</span>
              <span
                aria-hidden="true"
                className="inline-block translate-y-[1px] transition-transform duration-500 ease-quill group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
            <Link
              href="/contact"
              className="caps group inline-flex items-center gap-3 text-ink-900 hover:text-brass-300"
            >
              <span className="link-underline-draw">{t("cta.contact")}</span>
              <span
                aria-hidden="true"
                className="inline-block translate-y-[1px] transition-transform duration-500 ease-quill group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </motion.div>
        </div>

        <motion.aside
          variants={itemVariants}
          className="md:col-span-3 md:col-start-10 md:pt-24"
        >
          <div className="flex flex-col gap-10 border-l border-brass-300/40 pl-5 md:items-start">
            <div>
              <p className="caps-sm text-brass-300">{t("mark.city")}</p>
              <p className="mt-2 font-display text-[1.25rem] leading-[1.25] text-ink-900">
                {tContact("addressLine1")}
                <br />
                {tContact("addressLine2")}
              </p>
            </div>
            <div>
              <p className="caps-sm text-brass-300">
                {tContact("phoneLabel")}
              </p>
              <a
                href={`tel:${tContact("phone").replace(/\s/g, "")}`}
                className="link-underline-draw mt-2 block font-display text-[1.25rem] text-ink-900"
              >
                {tContact("phone")}
              </a>
            </div>
            <div>
              <p className="caps-sm text-brass-300">{t("mark.estLabel")}</p>
              <p className="mt-2 font-serif text-[0.95rem] leading-relaxed text-ink-900/70">
                Mon – Fri  ·  08:30 – 16:30
              </p>
            </div>
          </div>
        </motion.aside>
      </motion.div>
    </section>
  );
}
