"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";

type Area = { number: string; title: string; body: string };

export function ServicesList() {
  const t = useTranslations("services");
  const prefersReduced = useReducedMotion();
  const items = t.raw("list") as Area[];

  return (
    <section className="mx-auto max-w-[1360px] px-6 pb-24 md:px-10 md:pb-32">
      <div className="grid grid-cols-1 md:grid-cols-12">
        <ol className="md:col-span-10 md:col-start-2">
          {items.map((area, i) => (
            <motion.li
              key={area.number}
              initial={prefersReduced ? {} : { opacity: 0, y: 24 }}
              whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0, margin: "0px 0px 9999px 0px" }}
              transition={{
                duration: 1,
                ease: [0.19, 1, 0.22, 1],
                delay: Math.min(i * 0.05, 0.3),
              }}
              className="group relative grid grid-cols-[2.75rem_1fr] items-start gap-6 border-t border-brass-300/25 py-10 transition-[padding] duration-500 ease-quill md:grid-cols-[5rem_1fr] md:gap-10 md:py-14 md:hover:pl-5"
            >
              <span className="numeral font-display text-[1.5rem] leading-none transition-colors duration-500 ease-quill group-hover:text-brass-400 md:text-[2.25rem]">
                {area.number}
              </span>
              <div className="grid grid-cols-1 gap-x-10 gap-y-4 md:grid-cols-12">
                <h2 className="font-display text-[clamp(1.625rem,3vw,2.25rem)] leading-[1.15] text-ink-900 md:col-span-5">
                  {area.title}
                </h2>
                <p className="font-serif text-[1.05rem] leading-[1.75] text-ink-900/85 md:col-span-7">
                  {area.body}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
