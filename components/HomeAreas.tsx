"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/routing";

type Area = { number: string; title: string; body: string };

export function HomeAreas() {
  const t = useTranslations("home.areas");
  const tList = useTranslations("services");
  const prefersReduced = useReducedMotion();

  const areas: Area[] = tList.raw("list") as Area[];

  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <header className="md:col-span-6 md:col-start-2">
            <h2 className="font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05] text-ink-900">
              <em className="italic">{t("title")}</em>
            </h2>
          </header>
          <div className="md:col-span-4 md:col-start-8">
            <p className="max-w-[40ch] font-serif text-[1.05rem] leading-[1.7] text-ink-900/80">
              {t("intro")}
            </p>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:mt-20 md:grid-cols-12">
          <ol className="md:col-span-10 md:col-start-2">
            {areas.map((area, i) => (
              <motion.li
                key={area.number}
                initial={prefersReduced ? {} : { opacity: 0, y: 24 }}
                whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0, margin: "0px 0px 9999px 0px" }}
                transition={{
                  duration: 1,
                  ease: [0.19, 1, 0.22, 1],
                  delay: Math.min(i * 0.04, 0.2),
                }}
                className="group relative grid grid-cols-[2.5rem_1fr] items-baseline gap-6 border-t border-brass-300/20 py-7 transition-[padding] duration-500 ease-quill last:border-b md:grid-cols-[4rem_1fr] md:gap-10 md:py-9 md:hover:pl-4"
              >
                <span className="numeral font-display text-[1.25rem] leading-none transition-colors duration-500 ease-quill group-hover:text-brass-400 md:text-[1.75rem]">
                  {area.number}
                </span>
                <div className="grid grid-cols-1 gap-x-10 gap-y-3 md:grid-cols-12 md:items-baseline">
                  <h3 className="font-display text-[1.375rem] leading-[1.2] text-ink-900 md:col-span-5 md:text-[1.75rem]">
                    {area.title}
                  </h3>
                  <p className="font-serif text-[1rem] leading-[1.65] text-ink-900/75 md:col-span-7">
                    {area.body}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-10 md:col-start-2">
            <Link
              href="/services"
              className="caps group inline-flex items-center gap-3 text-ink-900 hover:text-brass-300"
            >
              <span className="link-underline-draw">{t("seeAll")}</span>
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
    </section>
  );
}
