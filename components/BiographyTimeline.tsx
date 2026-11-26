"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useTranslations } from "next-intl";

type Entry = { year: string; title: string; body: string };

export function BiographyTimeline() {
  const t = useTranslations("biography");
  const entries = t.raw("timeline") as Entry[];
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 20%"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="mx-auto max-w-[1360px] px-6 pb-16 md:px-10 md:pb-24">
      <div className="grid grid-cols-1 md:grid-cols-12">
        <div ref={ref} className="relative md:col-span-9 md:col-start-2">
          <span
            aria-hidden="true"
            className="absolute left-[9px] top-0 h-full w-px bg-brass-300/20 md:left-[11px]"
          />
          <motion.span
            aria-hidden="true"
            style={{ height: prefersReduced ? "100%" : lineHeight }}
            className="absolute left-[9px] top-0 w-px origin-top bg-brass-300 md:left-[11px]"
          />
          <ol className="space-y-14 md:space-y-20">
            {entries.map((entry, i) => (
              <motion.li
                key={entry.year}
                initial={prefersReduced ? {} : { opacity: 0, y: 24 }}
                whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0, margin: "0px 0px 9999px 0px" }}
                transition={{
                  duration: 1,
                  ease: [0.19, 1, 0.22, 1],
                  delay: Math.min(i * 0.06, 0.25),
                }}
                className="relative grid grid-cols-[2.5rem_1fr] items-start gap-5 md:grid-cols-[6rem_1fr] md:gap-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-[3px] top-[0.65rem] h-[14px] w-[14px] rounded-full border border-brass-300 bg-parchment-100 md:left-[5px]"
                />
                <p className="caps-sm pl-6 pt-[0.35rem] text-brass-300 md:pl-0 md:text-[0.72rem]">
                  {entry.year}
                </p>
                <div className="pl-6 md:pl-0">
                  <h3 className="font-display text-[clamp(1.5rem,2.75vw,2.25rem)] leading-[1.15] text-ink-900">
                    {entry.title}
                  </h3>
                  <p className="mt-4 max-w-[60ch] font-serif text-[1.05rem] leading-[1.75] text-ink-900/85">
                    {entry.body}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
