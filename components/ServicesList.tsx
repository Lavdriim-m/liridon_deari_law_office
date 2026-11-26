"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/routing";
import { GoldRule } from "./GoldRule";
import { Reveal } from "./Reveal";
import { ScrollReveal } from "./ScrollReveal";
import { ScrollParallax } from "./ScrollParallax";

type Area = { number: string; title: string; body: string };

export function ServicesList() {
  const t = useTranslations("services");
  const prefersReduced = useReducedMotion();
  const items = t.raw("list") as Area[];

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const progressRaw = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const progress = useSpring(progressRaw, {
    stiffness: 100,
    damping: 24,
    mass: 0.6,
  });

  return (
    <section
      ref={sectionRef}
      className="relative bg-bone-200 text-ink-900"
      data-ground="bone"
    >
      {/* Top scroll-progress bar */}
      <motion.span
        aria-hidden="true"
        style={{
          scaleX: prefersReduced ? 1 : progress,
          transformOrigin: "left center",
        }}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 block h-[2px] bg-gold-300/80"
      />

      <div className="relative mx-auto max-w-edition px-6 pt-12 md:px-10 md:pt-16">
        <div className="grid grid-cols-1 gap-y-10 md:grid-cols-12 md:gap-x-10">
          <ScrollParallax as="aside" offset={32} className="md:col-span-3">
            <ScrollReveal direction="right" distance={20}>
              <p className="caps-sm text-gold-400">N° 02</p>
              <GoldRule className="mt-3 w-16" />
              <p className="caps-sm mt-3 text-ink-900/60">{t("eyebrow")}</p>
            </ScrollReveal>
          </ScrollParallax>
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
              initial={
                prefersReduced
                  ? {}
                  : {
                      opacity: 0,
                      y: 40,
                      filter: "blur(6px)",
                      x: i % 2 === 0 ? -16 : 16,
                    }
              }
              whileInView={
                prefersReduced
                  ? {}
                  : { opacity: 1, y: 0, x: 0, filter: "blur(0px)" }
              }
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 1.05,
                ease: [0.19, 1, 0.22, 1],
                delay: Math.min(i * 0.04, 0.2),
              }}
              className="row-card group relative grid grid-cols-[3rem_1fr] gap-x-6 gap-y-5 border-t border-ink-900/15 py-12 last:border-b md:grid-cols-12 md:gap-x-10 md:gap-y-2 md:py-16"
            >
              <span className="roman-numeral text-[2rem] leading-none transition-colors duration-500 ease-quill group-hover:text-gold-400 md:col-span-2 md:text-[5rem]">
                {area.number}.
              </span>
              <h2 className="font-display text-[clamp(1.5rem,2.8vw,2.25rem)] leading-[1.15] tracking-[-0.01em] text-ink-900 transition-transform duration-500 ease-quill group-hover:translate-x-1 md:col-span-4">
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
        <motion.div
          initial={
            prefersReduced ? {} : { opacity: 0, y: 24, filter: "blur(4px)" }
          }
          whileInView={
            prefersReduced ? {} : { opacity: 1, y: 0, filter: "blur(0px)" }
          }
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.1, ease: [0.19, 1, 0.22, 1] }}
          className="grid grid-cols-1 gap-8 border-t border-gold-300/40 pt-10 md:grid-cols-12"
        >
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
              className="group caps-lg link-draw inline-flex items-center gap-3 text-ink-900"
            >
              <span>{t("cta.button")}</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-500 ease-quill group-hover:translate-x-1.5"
              >
                →
              </span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
