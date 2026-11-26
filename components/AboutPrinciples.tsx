"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/routing";
import { GoldRule } from "./GoldRule";
import { Reveal } from "./Reveal";

type Item = { label: string; body: string };

export function AboutPrinciples() {
  const t = useTranslations("about.principles");
  const tCta = useTranslations("about.cta");
  const prefersReduced = useReducedMotion();
  const items = t.raw("items") as Item[];

  return (
    <section
      className="relative overflow-hidden bg-ink-900 text-bone-100"
      data-ground="ink"
    >
      <div className="relative mx-auto max-w-edition px-6 py-24 md:px-10 md:py-32">
        <div className="grid grid-cols-1 gap-y-16 md:grid-cols-12 md:gap-x-10">
          <div className="md:col-span-4">
            <p className="caps-sm text-gold-200">N° 03</p>
            <GoldRule className="mt-3 w-16" />
            <Reveal
              as="h2"
              className="mt-6 font-display text-[clamp(2.5rem,5vw,3.75rem)] leading-[1.02] tracking-[-0.015em] text-bone-100"
            >
              <em className="italic">{t("title")}</em>
            </Reveal>
          </div>

          <dl className="md:col-span-7 md:col-start-6">
            {items.map((item, i) => (
              <motion.div
                key={item.label}
                initial={prefersReduced ? {} : { opacity: 0, y: 20 }}
                whileInView={
                  prefersReduced ? {} : { opacity: 1, y: 0 }
                }
                viewport={{
                  once: true,
                  amount: 0,
                  margin: "0px 0px 9999px 0px",
                }}
                transition={{
                  duration: 1,
                  ease: [0.19, 1, 0.22, 1],
                  delay: i * 0.06,
                }}
                className="group relative grid grid-cols-1 border-t border-gold-300/20 py-9 md:grid-cols-[11rem_1fr] md:gap-8 md:py-10 last:border-b"
              >
                <dt className="caps-lg text-gold-200">{item.label}</dt>
                <dd className="mt-3 font-serif text-[1.03rem] leading-[1.75] text-bone-100/85 md:mt-0">
                  {item.body}
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-6 border-t border-gold-300/30 pt-10 md:mt-28 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <h3 className="font-display text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.2] text-bone-100">
              {tCta("title")}
            </h3>
          </div>
          <div className="md:col-span-5 md:text-right">
            <Link
              href="/biography"
              className="caps-lg link-rule inline-flex items-center gap-3 text-bone-100"
            >
              <span>{tCta("button")}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
