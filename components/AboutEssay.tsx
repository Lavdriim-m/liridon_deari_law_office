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
import { GoldRule } from "./GoldRule";
import { Reveal } from "./Reveal";
import { ScrollReveal } from "./ScrollReveal";
import { ScrollParallax } from "./ScrollParallax";

export function AboutEssay() {
  const t = useTranslations("about");
  const prefersReduced = useReducedMotion();

  const quoteRef = useRef<HTMLQuoteElement>(null);
  const { scrollYProgress } = useScroll({
    target: quoteRef,
    offset: ["start end", "end start"],
  });
  const rawScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1.02, 1]);
  const rawOpacity = useTransform(scrollYProgress, [0, 0.35, 0.7, 1], [0.35, 1, 1, 0.5]);
  const scale = useSpring(rawScale, { stiffness: 80, damping: 22, mass: 0.6 });
  const opacity = useSpring(rawOpacity, { stiffness: 80, damping: 22, mass: 0.6 });

  return (
    <section
      className="relative bg-bone-200 text-ink-900"
      data-ground="bone"
    >
      <div className="relative mx-auto max-w-edition px-6 pt-10 md:px-10 md:pt-14">
        <div className="grid grid-cols-1 gap-y-10 md:grid-cols-12 md:gap-x-10">
          <ScrollParallax as="aside" offset={28} className="md:col-span-3">
            <ScrollReveal direction="right" distance={20}>
              <p className="caps-sm text-gold-400">N° 02</p>
              <GoldRule className="mt-3 w-16" />
              <p className="caps-sm mt-3 text-ink-900/60">{t("eyebrow")}</p>
            </ScrollReveal>
          </ScrollParallax>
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
                initial={
                  prefersReduced
                    ? {}
                    : { opacity: 0, y: 24, filter: "blur(5px)" }
                }
                whileInView={
                  prefersReduced
                    ? {}
                    : { opacity: 1, y: 0, filter: "blur(0px)" }
                }
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 1.05,
                  ease: [0.19, 1, 0.22, 1],
                  delay: i * 0.08,
                }}
                className="mb-6 font-serif text-[1.075rem] leading-[1.8] text-ink-900/90"
              >
                {t(`essay.${key}`)}
              </motion.p>
            ))}
          </article>
        </div>
      </div>

      {/* Pull quote breaking into the gutter — scroll-driven scale + opacity */}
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
            ref={quoteRef}
            style={prefersReduced ? undefined : { scale, opacity }}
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
            <ScrollReveal as="p" distance={28} blur className="font-serif text-[1.075rem] leading-[1.8] text-ink-900/90">
              {t("essay.p3")}
            </ScrollReveal>
          </article>
        </div>
      </div>
    </section>
  );
}
