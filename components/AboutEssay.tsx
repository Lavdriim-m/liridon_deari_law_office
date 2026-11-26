"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { GoldRule } from "./GoldRule";
import { Reveal } from "./Reveal";

export function AboutEssay() {
  const t = useTranslations("about");
  const prefersReduced = useReducedMotion();

  return (
    <section
      className="relative bg-bone-200 text-ink-900"
      data-ground="bone"
    >
      <div className="relative mx-auto max-w-edition px-6 pt-10 md:px-10 md:pt-14">
        <div className="grid grid-cols-1 gap-y-10 md:grid-cols-12 md:gap-x-10">
          <aside className="md:col-span-3">
            <p className="caps-sm text-gold-400">N° 02</p>
            <GoldRule className="mt-3 w-16" />
            <p className="caps-sm mt-3 text-ink-900/60">{t("eyebrow")}</p>
          </aside>
          <div className="md:col-span-9">
            <Reveal
              as="h1"
              className="font-display text-[clamp(2.75rem,5.75vw,4.75rem)] leading-[1.02] tracking-[-0.02em] text-ink-900 text-balance"
            >
              {t("title")}
            </Reveal>
            <Reveal
              as="p"
              delay={0.08}
              className="mt-8 max-w-[58ch] font-serif text-[1.15rem] italic leading-[1.7] text-ink-900/85"
            >
              {t("intro")}
            </Reveal>
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-edition px-6 pb-20 pt-14 md:px-10 md:pb-28 md:pt-20">
        <div className="grid grid-cols-1 gap-y-12 md:grid-cols-12 md:gap-x-10">
          <article className="md:col-span-7 md:col-start-4">
            {["p1", "p2"].map((key, i) => (
              <motion.p
                key={key}
                initial={prefersReduced ? {} : { opacity: 0, y: 16 }}
                whileInView={
                  prefersReduced ? {} : { opacity: 1, y: 0 }
                }
                viewport={{
                  once: true,
                  amount: 0,
                  margin: "0px 0px 9999px 0px",
                }}
                transition={{
                  duration: 0.95,
                  ease: [0.19, 1, 0.22, 1],
                  delay: i * 0.06,
                }}
                className="mb-6 font-serif text-[1.075rem] leading-[1.8] text-ink-900/90"
              >
                {t(`essay.${key}`)}
              </motion.p>
            ))}
          </article>
        </div>
      </div>

      {/* Pull quote breaking into the gutter */}
      <div className="relative mx-auto max-w-edition px-6 md:px-10">
        <div className="grid grid-cols-1 gap-y-10 md:grid-cols-12 md:gap-x-10">
          <div className="md:col-span-1 md:col-start-2 md:flex md:items-start md:justify-end md:pt-3">
            <GoldRule
              className="w-14 md:mt-1 md:w-full"
              orientation="horizontal"
              duration={1.3}
            />
          </div>
          <motion.blockquote
            initial={prefersReduced ? {} : { opacity: 0, y: 18 }}
            whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
            viewport={{
              once: true,
              amount: 0,
              margin: "0px 0px 9999px 0px",
            }}
            transition={{ duration: 1.1, ease: [0.19, 1, 0.22, 1] }}
            className="md:col-span-9 md:col-start-3"
          >
            <p className="max-w-[26ch] font-display text-[clamp(2rem,4.5vw,3.5rem)] italic leading-[1.1] tracking-[-0.015em] text-ink-900 text-balance">
              &ldquo;{t("pullQuote")}&rdquo;
            </p>
          </motion.blockquote>
        </div>
      </div>

      <div className="relative mx-auto max-w-edition px-6 py-20 md:px-10 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-12">
          <article className="md:col-span-7 md:col-start-4">
            <Reveal
              as="p"
              className="font-serif text-[1.075rem] leading-[1.8] text-ink-900/90"
            >
              {t("essay.p3")}
            </Reveal>
          </article>
        </div>
      </div>
    </section>
  );
}
