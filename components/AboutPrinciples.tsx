"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/routing";
import { GoldRule } from "./GoldRule";
import { Reveal } from "./Reveal";
import { ScrollParallax } from "./ScrollParallax";
import { ScrollReveal } from "./ScrollReveal";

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
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="animate-ambient-drift pointer-events-none absolute top-1/4 right-[6%] h-[460px] w-[460px] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(200,161,91,0.1), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-edition px-6 py-24 md:px-10 md:py-32">
        <div className="grid grid-cols-1 gap-y-16 md:grid-cols-12 md:gap-x-10">
          <ScrollParallax offset={36} className="md:col-span-4">
            <ScrollReveal direction="right" distance={24}>
              <p className="caps-sm text-gold-200">N° 03</p>
              <GoldRule className="mt-3 w-16" />
            </ScrollReveal>
            <Reveal
              as="h2"
              delay={0.1}
              className="mt-6 font-display text-[clamp(2.5rem,5vw,3.75rem)] leading-[1.02] tracking-[-0.015em] text-bone-100"
            >
              <em className="italic">{t("title")}</em>
            </Reveal>
          </ScrollParallax>

          <dl className="md:col-span-7 md:col-start-6">
            {items.map((item, i) => (
              <motion.div
                key={item.label}
                initial={
                  prefersReduced
                    ? {}
                    : {
                        opacity: 0,
                        y: 28,
                        filter: "blur(5px)",
                        x: i % 2 === 0 ? -14 : 14,
                      }
                }
                whileInView={
                  prefersReduced
                    ? {}
                    : { opacity: 1, y: 0, x: 0, filter: "blur(0px)" }
                }
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 1,
                  ease: [0.19, 1, 0.22, 1],
                  delay: Math.min(i * 0.07, 0.3),
                }}
                className="row-card group relative grid grid-cols-1 border-t border-gold-300/20 py-9 md:grid-cols-[11rem_1fr] md:gap-8 md:py-10 last:border-b"
              >
                <dt className="caps-lg text-gold-200 transition-colors duration-500 ease-quill group-hover:text-gold-100">
                  {item.label}
                </dt>
                <dd className="mt-3 font-serif text-[1.03rem] leading-[1.75] text-bone-100/85 transition-transform duration-500 ease-quill group-hover:translate-x-1 md:mt-0">
                  {item.body}
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>

        <motion.div
          initial={
            prefersReduced ? {} : { opacity: 0, y: 28, filter: "blur(4px)" }
          }
          whileInView={
            prefersReduced ? {} : { opacity: 1, y: 0, filter: "blur(0px)" }
          }
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: [0.19, 1, 0.22, 1] }}
          className="mt-20 grid grid-cols-1 gap-6 border-t border-gold-300/30 pt-10 md:mt-28 md:grid-cols-12 md:items-end"
        >
          <div className="md:col-span-7">
            <h3 className="font-display text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.2] text-bone-100">
              {tCta("title")}
            </h3>
          </div>
          <div className="md:col-span-5 md:text-right">
            <Link
              href="/biography"
              className="group caps-lg link-rule inline-flex items-center gap-3 text-bone-100"
            >
              <span>{tCta("button")}</span>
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
