"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/routing";
import { GoldRule } from "./GoldRule";
import { Reveal } from "./Reveal";

type Area = { number: string; title: string; body: string };

export function HomeAreas() {
  const t = useTranslations("home.areas");
  const tList = useTranslations("services");
  const prefersReduced = useReducedMotion();

  const areas: Area[] = tList.raw("list") as Area[];

  return (
    <section
      className="relative bg-bone-200 text-ink-900"
      data-ground="bone"
    >
      <div className="relative mx-auto max-w-edition px-6 py-24 md:px-10 md:py-32">
        <div className="grid grid-cols-1 gap-y-14 md:grid-cols-12 md:gap-x-10">
          {/* Margin label */}
          <aside className="md:col-span-3">
            <p className="caps-sm text-gold-400">N° 03</p>
            <GoldRule className="mt-3 w-16" duration={1.3} />
            <p className="caps-sm mt-3 text-ink-900/60">{t("eyebrow")}</p>
          </aside>

          {/* Right block */}
          <div className="md:col-span-9">
            <Reveal
              as="h2"
              className="font-display text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1.02] tracking-[-0.015em] text-ink-900 text-balance"
            >
              {t("title")}
            </Reveal>
            <Reveal
              as="p"
              delay={0.08}
              className="mt-8 max-w-[62ch] font-serif text-[1.08rem] leading-[1.7] text-ink-900/80"
            >
              {t("intro")}
            </Reveal>

            <ol className="mt-14 grid grid-cols-1 md:mt-20 md:grid-cols-2 md:gap-x-10">
              {areas.map((area, i) => (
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
                    duration: 0.9,
                    ease: [0.19, 1, 0.22, 1],
                    delay: Math.min(i * 0.05, 0.3),
                  }}
                  className="group relative grid grid-cols-[3rem_1fr] items-baseline gap-5 border-t border-ink-900/15 py-8 md:grid-cols-[3.5rem_1fr] md:gap-7 md:py-10"
                >
                  <span className="roman-numeral text-[1.5rem] md:text-[1.9rem]">
                    {area.number}.
                  </span>
                  <div>
                    <h3 className="font-display text-[1.25rem] leading-[1.2] text-ink-900 md:text-[1.45rem]">
                      {area.title}
                    </h3>
                    <p className="mt-2.5 font-serif text-[0.98rem] leading-[1.65] text-ink-900/75">
                      {area.body.length > 180
                        ? area.body.slice(0, 177) + "…"
                        : area.body}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>

            <div className="mt-14">
              <Link
                href="/services"
                className="caps-lg link-draw inline-flex items-center gap-3 text-ink-900"
              >
                <span>{t("seeAll")}</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-500 ease-quill group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
