"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";

export function AboutEssay() {
  const t = useTranslations("about");
  const prefersReduced = useReducedMotion();

  const paragraphs = ["p1", "p2", "p3"] as const;

  return (
    <section className="mx-auto max-w-[1360px] px-6 pb-24 md:px-10 md:pb-32">
      <div className="grid grid-cols-1 md:grid-cols-12">
        <article className="md:col-span-7 md:col-start-3">
          {paragraphs.slice(0, 2).map((key, i) => (
            <motion.p
              key={key}
              initial={prefersReduced ? {} : { opacity: 0, y: 16 }}
              whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0, margin: "0px 0px 9999px 0px" }}
              transition={{
                duration: 1,
                ease: [0.19, 1, 0.22, 1],
                delay: i * 0.05,
              }}
              className="mb-6 font-serif text-[1.15rem] leading-[1.8] text-ink-900/90"
            >
              {t(`essay.${key}`)}
            </motion.p>
          ))}

          <motion.figure
            initial={prefersReduced ? {} : { opacity: 0, y: 24 }}
            whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0, margin: "0px 0px 9999px 0px" }}
            transition={{
              duration: 1.1,
              ease: [0.19, 1, 0.22, 1],
            }}
            className="my-14 flex flex-col items-center gap-6 py-6 text-center md:my-20"
          >
            <motion.span
              aria-hidden="true"
              initial={prefersReduced ? {} : { scaleX: 0 }}
              whileInView={prefersReduced ? {} : { scaleX: 1 }}
              viewport={{ once: true, amount: 0, margin: "0px 0px 9999px 0px" }}
              transition={{
                duration: 1.4,
                ease: [0.19, 1, 0.22, 1],
              }}
              className="block h-[1px] w-24 origin-center bg-brass-300"
            />
            <blockquote className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] italic leading-[1.2] text-ink-900">
              &ldquo;{t("pullQuote")}&rdquo;
            </blockquote>
            <motion.span
              aria-hidden="true"
              initial={prefersReduced ? {} : { scaleX: 0 }}
              whileInView={prefersReduced ? {} : { scaleX: 1 }}
              viewport={{ once: true, amount: 0, margin: "0px 0px 9999px 0px" }}
              transition={{
                duration: 1.4,
                ease: [0.19, 1, 0.22, 1],
                delay: 0.15,
              }}
              className="block h-[1px] w-24 origin-center bg-brass-300"
            />
          </motion.figure>

          <motion.p
            initial={prefersReduced ? {} : { opacity: 0, y: 16 }}
            whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0, margin: "0px 0px 9999px 0px" }}
            transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
            className="font-serif text-[1.15rem] leading-[1.8] text-ink-900/90"
          >
            {t("essay.p3")}
          </motion.p>
        </article>
      </div>
    </section>
  );
}
