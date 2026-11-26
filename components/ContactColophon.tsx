"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { GoldRule } from "./GoldRule";
import { Reveal } from "./Reveal";
import { ScrollReveal } from "./ScrollReveal";
import { ScrollParallax } from "./ScrollParallax";

export function ContactColophon() {
  const t = useTranslations("contact");
  const tCard = useTranslations("contact.card");
  const prefersReduced = useReducedMotion();

  const cards = [
    {
      label: tCard("phoneLabel"),
      body: (
        <a
          href={`tel:${tCard("phone").replace(/\s/g, "")}`}
          className="link-draw"
        >
          {tCard("phone")}
        </a>
      ),
      textClass: "font-display text-[clamp(1.5rem,2.5vw,2rem)] leading-[1.15] text-bone-100",
      wrap: "mt-4",
    },
    {
      label: tCard("emailLabel"),
      body: (
        <a href={`mailto:${tCard("email")}`} className="link-draw break-all">
          {tCard("email")}
        </a>
      ),
      textClass: "font-display text-[clamp(1.25rem,2.15vw,1.75rem)] leading-[1.2] text-bone-100 break-all",
      wrap: "mt-4",
    },
    {
      label: tCard("addressLabel"),
      body: (
        <address className="mt-4 not-italic font-serif text-[1rem] leading-[1.7] text-bone-100/90">
          {tCard("addressLine1")}
          <br />
          {tCard("addressLine2")}
          <br />
          {tCard("addressLine3")}
        </address>
      ),
      textClass: "",
      wrap: "",
    },
  ];

  const hours = [
    { k: tCard("hoursWeekdays"), tone: "text-bone-100/90" },
    { k: tCard("hoursSaturday"), tone: "text-bone-100/70" },
    { k: tCard("hoursSunday"), tone: "text-bone-100/55" },
  ];

  return (
    <section
      className="relative overflow-hidden bg-ink-900 text-bone-100"
      data-ground="ink"
    >
      {/* Ambient drifting glow */}
      <div
        aria-hidden="true"
        className="animate-ambient-drift pointer-events-none absolute top-[6%] right-[8%] h-[480px] w-[480px] rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(200,161,91,0.1), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-edition px-6 pt-10 md:px-10 md:pt-14">
        <div className="grid grid-cols-1 gap-y-10 md:grid-cols-12 md:gap-x-10">
          <ScrollParallax as="aside" offset={32} className="md:col-span-4">
            <ScrollReveal direction="right" distance={22}>
              <p className="caps-sm text-gold-200">N° 05</p>
              <GoldRule className="mt-3 w-16" />
              <p className="caps-sm mt-3 text-bone-100/55">{t("eyebrow")}</p>
            </ScrollReveal>
          </ScrollParallax>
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
              className="mt-8 max-w-[52ch] font-serif text-[1.1rem] leading-[1.7] text-bone-100/85"
            >
              {t("intro")}
            </Reveal>
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-edition px-6 pb-24 pt-20 md:px-10 md:pb-32 md:pt-28">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: prefersReduced ? 0 : 0.12,
                delayChildren: prefersReduced ? 0 : 0.1,
              },
            },
          }}
          className="grid grid-cols-1 md:grid-cols-12 md:gap-10"
        >
          <GoldRule className="mb-6 md:col-span-12" />
          {cards.map((card, i) => (
            <motion.div
              key={card.label}
              variants={{
                hidden: prefersReduced
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 24, filter: "blur(5px)" },
                visible: {
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  transition: {
                    duration: 1,
                    ease: [0.19, 1, 0.22, 1],
                  },
                },
              }}
              className={`row-card group pr-2 md:col-span-4 ${i > 0 ? "mt-10 md:mt-0" : ""}`}
            >
              <p className="caps-sm text-gold-200 transition-colors duration-500 ease-quill group-hover:text-gold-100">
                {card.label}
              </p>
              {card.wrap ? (
                <p className={`${card.wrap} ${card.textClass}`}>{card.body}</p>
              ) : (
                card.body
              )}
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: prefersReduced ? 0 : 0.08,
                delayChildren: prefersReduced ? 0 : 0.15,
              },
            },
          }}
          className="mt-20 grid grid-cols-1 border-t border-gold-300/30 pt-8 md:grid-cols-12"
        >
          <div className="md:col-span-4">
            <p className="caps-sm text-gold-200">{tCard("hoursLabel")}</p>
          </div>
          <dl className="mt-4 space-y-2 font-serif text-[1rem] text-bone-100/90 md:col-span-8 md:mt-0">
            {hours.map((h, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: prefersReduced
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 10, filter: "blur(3px)" },
                  visible: {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    transition: {
                      duration: 0.8,
                      ease: [0.19, 1, 0.22, 1],
                    },
                  },
                }}
                className={`flex items-baseline justify-between gap-6 ${i < hours.length - 1 ? "border-b border-gold-300/15 pb-2" : ""}`}
              >
                <dt>{h.k.split("·")[0]?.trim()}</dt>
                <dd className={h.tone}>{h.k.split("·")[1]?.trim()}</dd>
              </motion.div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
