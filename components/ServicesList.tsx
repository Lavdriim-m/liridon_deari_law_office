"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/routing";
import { GoldRule } from "./GoldRule";
import { Reveal } from "./Reveal";

type Area = { number: string; title: string; body: string };

export function ServicesList() {
  const t = useTranslations("services");
  const prefersReduced = useReducedMotion();
  const items = t.raw("list") as Area[];

  return (
    <section
      className="relative bg-bone-200 text-ink-900"
      data-ground="bone"
    >
      <div className="relative mx-auto max-w-edition px-6 pt-12 md:px-10 md:pt-16">
        <div className="grid grid-cols-1 gap-y-10 md:grid-cols-12 md:gap-x-10">
          <aside className="md:col-span-3">
            <p className="caps-sm text-gold-400">N° 02</p>
            <GoldRule className="mt-3 w-16" />
            <p className="caps-sm mt-3 text-ink-900/60">{t("eyebrow")}</p>
          </aside>
          <div className="md:col-span-9">
            <Reveal
              as="h1"
              className="font-display text-[clamp(3rem,7vw,5.5rem)] leading-[1] tracking-[-0.02em] text-ink-900 text-balance"
            >
              {t("title")}
            </Reveal>
            <Reveal
              as="p"
              delay={0.08}
              className="mt-10 max-w-[62ch] font-serif text-[1.1rem] italic leading-[1.7] text-ink-900/80 md:text-[1.15rem]"
            >
              {t("intro")}
            </Reveal>
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-edition px-6 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24">
        <ol>
          {items.map((area, i) => (
            <motion.li
              key={area.number}
              initial={prefersReduced ? {} : { opacity: 0, y: 24 }}
              whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
              viewport={{
                once: true,
                amount: 0,
                margin: "0px 0px 9999px 0px",
              }}
              transition={{
                duration: 1,
                ease: [0.19, 1, 0.22, 1],
                delay: Math.min(i * 0.04, 0.2),
              }}
              className="group relative grid grid-cols-[3rem_1fr] gap-x-6 gap-y-5 border-t border-ink-900/15 py-12 last:border-b md:grid-cols-12 md:gap-x-10 md:gap-y-2 md:py-16"
            >
              <span className="roman-numeral text-[2rem] leading-none md:col-span-2 md:text-[5rem]">
                {area.number}.
              </span>
              <h2 className="font-display text-[clamp(1.5rem,2.8vw,2.25rem)] leading-[1.15] tracking-[-0.01em] text-ink-900 md:col-span-4">
                {area.title}
              </h2>
              <p className="col-span-2 font-serif text-[1.02rem] leading-[1.75] text-ink-900/85 md:col-span-6 md:col-start-7 md:mt-1 md:text-[1.075rem]">
                {area.body}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>

      {/* Closing CTA strip on bone */}
      <div className="relative mx-auto max-w-edition px-6 pb-28 md:px-10 md:pb-36">
        <div className="grid grid-cols-1 gap-8 border-t border-gold-300/40 pt-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <h3 className="font-display text-[clamp(1.75rem,3.4vw,2.5rem)] leading-[1.15] text-ink-900">
              <em className="italic">{t("cta.title")}</em>
            </h3>
            <p className="mt-5 max-w-[52ch] font-serif text-[1.02rem] leading-[1.7] text-ink-900/80">
              {t("cta.body")}
            </p>
          </div>
          <div className="flex items-end md:col-span-5 md:justify-end">
            <Link
              href="/contact"
              className="caps-lg link-draw inline-flex items-center gap-3 text-ink-900"
            >
              <span>{t("cta.button")}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
