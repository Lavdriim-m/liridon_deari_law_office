"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";

export function HomePhilosophy() {
  const t = useTranslations("home.philosophy");
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative border-t border-brass-300/25 bg-parchment-100/40 py-24 md:py-36">
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 px-6 md:grid-cols-12 md:px-10">
        <div className="md:col-span-3 md:col-start-2">
          <motion.div
            initial={prefersReduced ? {} : { opacity: 0, y: 12 }}
            whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0, margin: "0px 0px 9999px 0px" }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="sticky top-32 flex items-center gap-4"
          >
            <span aria-hidden="true" className="block h-[1px] w-10 bg-brass-300" />
            <span className="caps-sm text-brass-300">{t("eyebrow")}</span>
          </motion.div>
        </div>

        <div className="md:col-span-7">
          <motion.h2
            initial={prefersReduced ? {} : { opacity: 0, y: 24 }}
            whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0, margin: "0px 0px 9999px 0px" }}
            transition={{ duration: 1.1, ease: [0.19, 1, 0.22, 1] }}
            className="font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.08] text-ink-900"
          >
            <em className="italic text-ink-900">{t("title")}</em>
          </motion.h2>

          <motion.p
            initial={prefersReduced ? {} : { opacity: 0, y: 24 }}
            whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0, margin: "0px 0px 9999px 0px" }}
            transition={{
              duration: 1.1,
              ease: [0.19, 1, 0.22, 1],
              delay: 0.15,
            }}
            className="mt-10 max-w-[64ch] font-serif text-[1.1rem] leading-[1.75] text-ink-900/85"
          >
            {t("body")}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
