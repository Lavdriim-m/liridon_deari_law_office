"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/routing";
import { GoldRule } from "./GoldRule";

export function HomeClosing() {
  const t = useTranslations("home.closing");
  const tContact = useTranslations("contact.card");
  const prefersReduced = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden bg-ink-900 text-bone-100"
      data-ground="ink"
    >
      <div className="relative mx-auto max-w-edition px-6 py-24 md:px-10 md:py-36">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-x-10">
          {/* Left — oversized statement */}
          <div className="md:col-span-7">
            <p className="caps-sm mb-6 text-gold-200">N° 04 · {t("eyebrow")}</p>
            <motion.h2
              initial={prefersReduced ? {} : { opacity: 0, y: 26 }}
              whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
              viewport={{
                once: true,
                amount: 0,
                margin: "0px 0px 9999px 0px",
              }}
              transition={{ duration: 1.1, ease: [0.19, 1, 0.22, 1] }}
              className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[1.02] tracking-[-0.015em] text-bone-100 text-balance"
            >
              <em className="italic">{t("title")}</em>
            </motion.h2>
            <motion.p
              initial={prefersReduced ? {} : { opacity: 0, y: 20 }}
              whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
              viewport={{
                once: true,
                amount: 0,
                margin: "0px 0px 9999px 0px",
              }}
              transition={{
                duration: 1.1,
                ease: [0.19, 1, 0.22, 1],
                delay: 0.15,
              }}
              className="mt-8 max-w-[52ch] font-serif text-[1.08rem] leading-[1.75] text-bone-100/80"
            >
              {t("body")}
            </motion.p>
            <motion.div
              initial={prefersReduced ? {} : { opacity: 0, y: 12 }}
              whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
              viewport={{
                once: true,
                amount: 0,
                margin: "0px 0px 9999px 0px",
              }}
              transition={{
                duration: 1,
                ease: [0.19, 1, 0.22, 1],
                delay: 0.3,
              }}
              className="mt-10"
            >
              <Link
                href="/contact"
                className="caps-lg link-rule inline-flex items-center gap-3 text-bone-100"
              >
                <span>{t("cta")}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </motion.div>
          </div>

          {/* Right — colophon-style contact card, no box, hairlines only */}
          <aside className="md:col-span-5 md:col-start-8">
            <GoldRule duration={1.2} />
            <dl className="divide-y divide-gold-300/30">
              <div className="grid grid-cols-[6rem_1fr] items-baseline gap-4 py-5">
                <dt className="caps-sm text-gold-200">
                  {tContact("phoneLabel")}
                </dt>
                <dd className="font-serif text-[1.08rem] text-bone-100">
                  <a
                    href={`tel:${tContact("phone").replace(/\s/g, "")}`}
                    className="link-draw"
                  >
                    {tContact("phone")}
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-[6rem_1fr] items-baseline gap-4 py-5">
                <dt className="caps-sm text-gold-200">
                  {tContact("emailLabel")}
                </dt>
                <dd className="break-all font-serif text-[1.08rem] text-bone-100">
                  <a
                    href={`mailto:${tContact("email")}`}
                    className="link-draw"
                  >
                    {tContact("email")}
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-[6rem_1fr] items-baseline gap-4 py-5">
                <dt className="caps-sm text-gold-200">
                  {tContact("addressLabel")}
                </dt>
                <dd className="font-serif text-[0.98rem] leading-[1.6] text-bone-100/85">
                  {tContact("addressLine1")}, {tContact("addressLine2")}
                  <br />
                  {tContact("addressLine3")}
                </dd>
              </div>
              <div className="grid grid-cols-[6rem_1fr] items-baseline gap-4 py-5">
                <dt className="caps-sm text-gold-200">
                  {tContact("hoursLabel")}
                </dt>
                <dd className="font-serif text-[0.95rem] leading-[1.6] text-bone-100/85">
                  {tContact("hoursWeekdays")}
                  <br />
                  <span className="text-bone-100/65">
                    {tContact("hoursSaturday")}
                  </span>
                </dd>
              </div>
            </dl>
            <GoldRule duration={1.2} delay={0.1} />
          </aside>
        </div>
      </div>
    </section>
  );
}
