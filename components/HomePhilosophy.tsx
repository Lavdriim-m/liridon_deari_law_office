"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { Reveal } from "./Reveal";
import { ScrollReveal } from "./ScrollReveal";
import { ScrollParallax } from "./ScrollParallax";
import { GoldRule } from "./GoldRule";

export function HomePhilosophy() {
  const t = useTranslations("home.philosophy");
  const prefersReduced = useReducedMotion();

  return (
    <section
      className="relative bg-bone-200 text-ink-900"
      data-ground="bone"
    >
      <div className="relative mx-auto max-w-edition px-6 py-24 md:px-10 md:py-36">
        <div className="grid grid-cols-1 gap-y-16 md:grid-cols-12 md:gap-x-10">
          {/* Margin label with gentle parallax */}
          <ScrollParallax as="aside" offset={28} className="md:col-span-3">
            <ScrollReveal direction="right" distance={20} duration={0.9}>
              <p className="caps-sm text-gold-400">N° 02</p>
              <GoldRule className="mt-3 w-16" duration={1.3} />
              <p className="caps-sm mt-3 text-ink-900/60">{t("eyebrow")}</p>
            </ScrollReveal>
          </ScrollParallax>

          {/* Pull quote — breaks into the margin */}
          <div className="md:col-span-9">
            <Reveal as="h2" className="font-display text-[clamp(2.25rem,5.5vw,4.25rem)] leading-[1.08] tracking-[-0.015em] text-ink-900 text-balance">
              <em className="italic">{t("title")}</em>
            </Reveal>

            <motion.div
              initial={prefersReduced ? {} : { opacity: 0, y: 24, filter: "blur(4px)" }}
              whileInView={
                prefersReduced ? {} : { opacity: 1, y: 0, filter: "blur(0px)" }
              }
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 1,
                ease: [0.19, 1, 0.22, 1],
                delay: 0.1,
              }}
              className="mt-12 grid grid-cols-1 gap-x-10 md:grid-cols-12"
            >
              <div className="md:col-span-1 md:flex md:justify-end">
                <motion.span
                  className="font-display text-[2.5rem] leading-[1] text-gold-300"
                  animate={
                    prefersReduced
                      ? undefined
                      : { opacity: [0.7, 1, 0.7], scale: [1, 1.04, 1] }
                  }
                  transition={{
                    duration: 5,
                    ease: "easeInOut",
                    repeat: Infinity,
                  }}
                >
                  &sect;
                </motion.span>
              </div>
              <p className="md:col-span-10 max-w-[64ch] font-serif text-[1.08rem] leading-[1.8] text-ink-900/85 md:text-[1.15rem]">
                {t("body")}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
      <GoldRule className="mx-auto max-w-edition" soft />
    </section>
  );
}
