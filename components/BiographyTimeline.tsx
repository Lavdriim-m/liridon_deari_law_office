"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/routing";
import { LogoMark } from "./LogoMark";
import { GoldRule } from "./GoldRule";
import { Reveal } from "./Reveal";

type Entry = { year: string; title: string; body: string };

export function BiographyTimeline() {
  const t = useTranslations("biography");
  const tCta = useTranslations("biography.cta");
  const prefersReduced = useReducedMotion();
  const entries = t.raw("timeline") as Entry[];
  const scrollRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start 80%", "end 30%"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      className="relative overflow-hidden bg-ink-900 text-bone-100"
      data-ground="ink"
    >
      <div className="relative mx-auto max-w-edition px-6 pt-10 md:px-10 md:pt-14">
        <div className="grid grid-cols-1 gap-y-10 md:grid-cols-12 md:gap-x-10">
          <aside className="md:col-span-4">
            <p className="caps-sm text-gold-200">N° 03</p>
            <GoldRule className="mt-3 w-16" />
            <p className="caps-sm mt-3 text-bone-100/55">{t("eyebrow")}</p>
            <div className="mt-10 hidden md:block">
              <LogoMark size={176} />
            </div>
          </aside>
          <div className="md:col-span-8">
            <Reveal
              as="h1"
              className="font-display text-[clamp(3rem,6.5vw,5.5rem)] leading-[1] tracking-[-0.02em] text-bone-100 text-balance"
            >
              {t("title")}
            </Reveal>
            <Reveal
              as="p"
              delay={0.08}
              className="mt-8 max-w-[58ch] font-serif text-[1.1rem] leading-[1.7] text-bone-100/85"
            >
              {t("lead")}
            </Reveal>
            <Reveal
              as="p"
              delay={0.15}
              className="mt-6 max-w-[58ch] font-serif text-[0.95rem] italic leading-[1.65] text-bone-100/60"
            >
              {t("note")}
            </Reveal>
          </div>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="relative mx-auto mt-24 max-w-edition px-6 pb-24 md:px-10 md:pb-32"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 md:gap-x-10">
          <div className="hidden md:col-span-4 md:block" />
          <div className="relative md:col-span-8">
            {/* vertical track */}
            <span
              aria-hidden="true"
              className="absolute left-[7px] top-2 h-full w-px bg-gold-300/20 md:left-[11px]"
            />
            {/* progress track */}
            <motion.span
              aria-hidden="true"
              style={{ scaleY: prefersReduced ? 1 : scaleY }}
              className="absolute left-[7px] top-2 h-full w-px origin-top bg-gold-300 md:left-[11px]"
            />

            <ol className="space-y-16 md:space-y-20">
              {entries.map((entry, i) => (
                <motion.li
                  key={entry.year}
                  initial={prefersReduced ? {} : { opacity: 0, y: 24 }}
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
                    delay: Math.min(i * 0.05, 0.2),
                  }}
                  className="relative grid grid-cols-1 items-start gap-3 pl-9 md:grid-cols-[11rem_1fr] md:gap-10 md:pl-0"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-[0.65rem] inline-block h-[15px] w-[15px] -translate-x-[3px] rounded-full border border-gold-300 bg-ink-900 md:left-0 md:top-[1rem] md:translate-x-[4px]"
                  />
                  <span className="font-display text-[1.25rem] leading-[1.15] text-gold-200 md:pl-10 md:text-[1.45rem]">
                    {entry.year}
                  </span>
                  <div>
                    <h2 className="font-display text-[clamp(1.4rem,2.6vw,2rem)] leading-[1.15] tracking-[-0.01em] text-bone-100">
                      {entry.title}
                    </h2>
                    <p className="mt-4 max-w-[54ch] font-serif text-[1.02rem] leading-[1.75] text-bone-100/80">
                      {entry.body}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-6 border-t border-gold-300/30 pt-10 md:mt-28 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <h3 className="font-display text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.2] text-bone-100">
              <em className="italic">{tCta("title")}</em>
            </h3>
          </div>
          <div className="md:col-span-5 md:text-right">
            <Link
              href="/contact"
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
