"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";

type Item = { label: string; body: string };

export function AboutPrinciples() {
  const t = useTranslations("about.principles");
  const prefersReduced = useReducedMotion();
  const items = t.raw("items") as Item[];

  return (
    <section className="mx-auto max-w-[1360px] border-t border-brass-300/25 px-6 py-24 md:px-10 md:py-32">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-3 md:col-start-2">
          <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.1] text-ink-900">
            <em className="italic">{t("title")}</em>
          </h2>
        </div>

        <dl className="md:col-span-7 md:col-start-6">
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={prefersReduced ? {} : { opacity: 0, y: 20 }}
              whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0, margin: "0px 0px 9999px 0px" }}
              transition={{
                duration: 1,
                ease: [0.19, 1, 0.22, 1],
                delay: i * 0.06,
              }}
              className="grid grid-cols-1 border-t border-brass-300/20 py-8 md:grid-cols-[10rem_1fr] md:gap-8"
            >
              <dt className="font-display text-[1.25rem] italic leading-[1.2] text-brass-300">
                {item.label}
              </dt>
              <dd className="mt-3 font-serif text-[1.05rem] leading-[1.75] text-ink-900/85 md:mt-0">
                {item.body}
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
