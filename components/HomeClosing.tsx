"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/routing";
import { GoldRule } from "./GoldRule";

export function HomeClosing() {
  const t = useTranslations("home.closing");
  const tContact = useTranslations("contact.card");
  const prefersReduced = useReducedMotion();

  const rows = [
    {
      label: tContact("phoneLabel"),
      body: (
        <a
          href={`tel:${tContact("phone").replace(/\s/g, "")}`}
          className="link-draw"
        >
          {tContact("phone")}
        </a>
      ),
      className: "font-serif text-[1.08rem] text-bone-100",
    },
    {
      label: tContact("emailLabel"),
      body: (
        <a href={`mailto:${tContact("email")}`} className="link-draw break-all">
          {tContact("email")}
        </a>
      ),
      className: "font-serif text-[1.08rem] text-bone-100",
    },
    {
      label: tContact("addressLabel"),
      body: (
        <>
          {tContact("addressLine1")}, {tContact("addressLine2")}
          <br />
          {tContact("addressLine3")}
        </>
      ),
      className: "font-serif text-[0.98rem] leading-[1.6] text-bone-100/85",
    },
    {
      label: tContact("hoursLabel"),
      body: (
        <>
          {tContact("hoursWeekdays")}
          <br />
          <span className="text-bone-100/65">{tContact("hoursSaturday")}</span>
        </>
      ),
      className: "font-serif text-[0.95rem] leading-[1.6] text-bone-100/85",
    },
  ];

  return (
    <section
      className="relative overflow-hidden bg-ink-900 text-bone-100"
      data-ground="ink"
    >
      {/* Ambient drifting glow */}
      <div
        aria-hidden="true"
        className="animate-ambient-drift pointer-events-none absolute -bottom-32 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(200,161,91,0.12), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-edition px-6 py-24 md:px-10 md:py-36">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-x-10">
          {/* Left — oversized statement */}
          <div className="md:col-span-7">
            <motion.p
              initial={
                prefersReduced ? {} : { opacity: 0, letterSpacing: "0.05em" }
              }
              whileInView={
                prefersReduced ? {} : { opacity: 1, letterSpacing: "0.2em" }
              }
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
              className="caps-sm mb-6 text-gold-200"
            >
              N° 04 · {t("eyebrow")}
            </motion.p>
            <motion.h2
              initial={
                prefersReduced ? {} : { opacity: 0, y: 32, filter: "blur(6px)" }
              }
              whileInView={
                prefersReduced ? {} : { opacity: 1, y: 0, filter: "blur(0px)" }
              }
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
              className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[1.02] tracking-[-0.015em] text-bone-100 text-balance"
            >
              <em className="italic">{t("title")}</em>
            </motion.h2>
            <motion.p
              initial={
                prefersReduced ? {} : { opacity: 0, y: 24, filter: "blur(4px)" }
              }
              whileInView={
                prefersReduced ? {} : { opacity: 1, y: 0, filter: "blur(0px)" }
              }
              viewport={{ once: true, amount: 0.2 }}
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
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 1,
                ease: [0.19, 1, 0.22, 1],
                delay: 0.3,
              }}
              className="mt-10"
            >
              <Link
                href="/contact"
                className="group caps-lg link-rule inline-flex items-center gap-3 text-bone-100"
              >
                <span>{t("cta")}</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-500 ease-quill group-hover:translate-x-1.5"
                >
                  →
                </span>
              </Link>
            </motion.div>
          </div>

          {/* Right — colophon-style contact card, no box, hairlines only */}
          <aside className="md:col-span-5 md:col-start-8">
            <GoldRule duration={1.2} />
            <motion.dl
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: prefersReduced ? 0 : 0.1,
                    delayChildren: prefersReduced ? 0 : 0.1,
                  },
                },
              }}
              className="divide-y divide-gold-300/30"
            >
              {rows.map((row) => (
                <motion.div
                  key={row.label}
                  variants={{
                    hidden: prefersReduced
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 14, filter: "blur(3px)" },
                    visible: {
                      opacity: 1,
                      y: 0,
                      filter: "blur(0px)",
                      transition: {
                        duration: 0.9,
                        ease: [0.19, 1, 0.22, 1],
                      },
                    },
                  }}
                  className="row-card grid grid-cols-[6rem_1fr] items-baseline gap-4 py-5 pr-2"
                >
                  <dt className="caps-sm text-gold-200">{row.label}</dt>
                  <dd className={row.className}>{row.body}</dd>
                </motion.div>
              ))}
            </motion.dl>
            <GoldRule duration={1.2} delay={0.1} />
          </aside>
        </div>
      </div>
    </section>
  );
}
