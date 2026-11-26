"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/routing";
import { LogoMark } from "./LogoMark";

export function HomeClosing() {
  const t = useTranslations("home.closing");
  const tContact = useTranslations("contact.card");
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-t border-brass-300/30 bg-ink-900 py-24 text-parchment-100 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          background:
            "radial-gradient(circle at 20% 10%, rgba(214,179,112,0.6), transparent 40%), radial-gradient(circle at 80% 90%, rgba(214,179,112,0.6), transparent 40%)",
        }}
      />
      <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 gap-16 px-6 md:grid-cols-12 md:items-center md:gap-10 md:px-10">
        <div className="md:col-span-7 md:col-start-1">
          <motion.h2
            initial={prefersReduced ? {} : { opacity: 0, y: 24 }}
            whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0, margin: "0px 0px 9999px 0px" }}
            transition={{
              duration: 1.1,
              ease: [0.19, 1, 0.22, 1],
            }}
            className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.05]"
          >
            <em className="italic">{t("title")}</em>
          </motion.h2>
          <motion.p
            initial={prefersReduced ? {} : { opacity: 0, y: 24 }}
            whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0, margin: "0px 0px 9999px 0px" }}
            transition={{
              duration: 1.1,
              ease: [0.19, 1, 0.22, 1],
              delay: 0.15,
            }}
            className="mt-6 max-w-[54ch] font-serif text-[1.08rem] leading-[1.75] text-parchment-100/80"
          >
            {t("body")}
          </motion.p>
        </div>

        <motion.aside
          initial={prefersReduced ? {} : { opacity: 0, y: 16 }}
          whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0, margin: "0px 0px 9999px 0px" }}
          transition={{
            duration: 1.1,
            ease: [0.19, 1, 0.22, 1],
            delay: 0.25,
          }}
          className="md:col-span-5 md:col-start-8"
        >
          <div className="flex flex-col gap-8 border border-brass-300/30 bg-ink-800/40 p-8 md:p-10">
            <div className="flex items-center gap-5">
              <div className="rounded-sm bg-parchment-50 p-3">
                <LogoMark size={56} />
              </div>
              <div>
                <p className="font-display text-[1.25rem] leading-[1.15] text-parchment-100">
                  {tContact("name")}
                </p>
                <p className="caps-sm mt-[0.35rem] text-brass-100">
                  {tContact("title")}
                </p>
              </div>
            </div>

            <div className="gold-rule-solid opacity-30" />

            <dl className="space-y-5 font-serif text-[1rem] text-parchment-100">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="caps-sm text-parchment-100/55">
                  {tContact("phoneLabel")}
                </dt>
                <dd>
                  <a
                    href={`tel:${tContact("phone").replace(/\s/g, "")}`}
                    className="link-underline-draw text-parchment-100 hover:text-parchment-100"
                  >
                    {tContact("phone")}
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="caps-sm text-parchment-100/55">
                  {tContact("emailLabel")}
                </dt>
                <dd className="truncate">
                  <a
                    href={`mailto:${tContact("email")}`}
                    className="link-underline-draw text-parchment-100 hover:text-parchment-100"
                  >
                    {tContact("email")}
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="caps-sm text-parchment-100/55">
                  {tContact("hoursLabel")}
                </dt>
                <dd className="text-right text-[0.95rem] text-parchment-100/80">
                  {tContact("hoursWeekdays")}
                </dd>
              </div>
            </dl>

            <Link
              href="/contact"
              className="caps group inline-flex items-center justify-between gap-3 border-t border-brass-300/40 pt-5 text-brass-100 transition-colors duration-500 ease-quill hover:text-brass-200"
            >
              <span className="relative pb-[2px]">
                {t("cta")}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[1px] bg-brass-100"
                />
              </span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-500 ease-quill group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
