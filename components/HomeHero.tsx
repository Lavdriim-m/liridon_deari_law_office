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
import { LogoMark } from "./LogoMark";
import { WordReveal } from "./WordReveal";

export function HomeHero() {
  const t = useTranslations("home");
  const tContact = useTranslations("contact.card");
  const tMeta = useTranslations("meta");
  const prefersReduced = useReducedMotion();

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const parallaxGlowRaw = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const parallaxGlow = useSpring(parallaxGlowRaw, {
    stiffness: 80,
    damping: 20,
    mass: 0.6,
  });

  const today = new Date();
  const dateStamp = new Intl.DateTimeFormat("en-GB", {
    year: "numeric",
    month: "short",
  })
    .format(today)
    .toUpperCase();

  const contactItems = [
    {
      label: tContact("addressLabel"),
      body: (
        <>
          {tContact("addressLine1")}
          <br />
          {tContact("addressLine2")}
          <br />
          {tContact("addressLine3")}
        </>
      ),
      className: "md:col-span-4",
    },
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
      className: "md:col-span-3",
    },
    {
      label: tContact("emailLabel"),
      body: (
        <a
          href={`mailto:${tContact("email")}`}
          className="link-draw break-all"
        >
          {tContact("email")}
        </a>
      ),
      className: "md:col-span-3",
    },
    {
      label: tContact("hoursLabel"),
      body: tContact("hoursWeekdays"),
      className: "md:col-span-2 md:text-right",
    },
  ];

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-ink-900 pb-24 pt-10 text-bone-100 md:pb-16 md:pt-14"
      data-ground="ink"
    >
      {/* Ambient drifting glows — purely decorative */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { y: parallaxGlow }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="animate-ambient-drift absolute -top-32 left-[8%] h-[520px] w-[520px] rounded-full blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, rgba(200,161,91,0.14), transparent 60%)",
          }}
        />
        <div
          className="animate-ambient-drift absolute -bottom-24 right-[4%] h-[420px] w-[420px] rounded-full blur-[110px]"
          style={{
            background:
              "radial-gradient(circle, rgba(200,161,91,0.08), transparent 65%)",
            animationDelay: "-6s",
            animationDuration: "22s",
          }}
        />
      </motion.div>

      <div className="relative mx-auto max-w-edition px-6 md:px-10">
        {/* Masthead stripe */}
        <motion.div
          initial={prefersReduced ? {} : { opacity: 0, y: -8 }}
          animate={prefersReduced ? {} : { opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1], delay: 0.1 }}
          className="relative grid grid-cols-2 items-center gap-6 border-t border-b border-gold-300/40 py-3 md:grid-cols-3"
        >
          <motion.p
            initial={
              prefersReduced ? {} : { opacity: 0, letterSpacing: "0.05em" }
            }
            animate={
              prefersReduced ? {} : { opacity: 1, letterSpacing: "0.2em" }
            }
            transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1], delay: 0.4 }}
            className="caps-sm text-bone-100/75"
          >
            {tMeta("officeLabel")} · {tMeta("cityShort")}
          </motion.p>
          <motion.p
            initial={prefersReduced ? {} : { opacity: 0 }}
            animate={prefersReduced ? {} : { opacity: 1 }}
            transition={{
              duration: 1.4,
              ease: [0.19, 1, 0.22, 1],
              delay: 0.55,
            }}
            className="caps-sm hidden text-center text-gold-200 md:block"
          >
            Numri · N° 001
          </motion.p>
          <motion.p
            initial={
              prefersReduced ? {} : { opacity: 0, letterSpacing: "0.05em" }
            }
            animate={
              prefersReduced ? {} : { opacity: 1, letterSpacing: "0.2em" }
            }
            transition={{
              duration: 1.2,
              ease: [0.19, 1, 0.22, 1],
              delay: 0.45,
            }}
            className="caps-sm text-right text-bone-100/75"
          >
            {dateStamp}
          </motion.p>
        </motion.div>

        {/* Main composition */}
        <div className="relative mt-16 grid grid-cols-1 gap-y-14 md:mt-24 md:grid-cols-12 md:gap-y-14">
          {/* Logo plate — static once it lands; brief entry fade only */}
          <motion.div
            initial={prefersReduced ? {} : { opacity: 0, scale: 0.92 }}
            animate={prefersReduced ? {} : { opacity: 1, scale: 1 }}
            transition={{
              duration: 1.1,
              ease: [0.19, 1, 0.22, 1],
              delay: 0.2,
            }}
            className="md:col-span-3"
          >
            <div className="hidden md:block">
              <LogoMark size={176} />
            </div>
            <div className="md:hidden">
              <LogoMark size={96} />
            </div>
          </motion.div>

          {/* Display name block */}
          <div className="md:col-span-9 md:pl-4 lg:pl-10">
            <motion.p
              initial={
                prefersReduced ? {} : { opacity: 0, letterSpacing: "0.05em" }
              }
              animate={
                prefersReduced ? {} : { opacity: 1, letterSpacing: "0.2em" }
              }
              transition={{
                duration: 1.2,
                ease: [0.19, 1, 0.22, 1],
                delay: 0.1,
              }}
              className="caps-sm mb-6 text-gold-200"
            >
              {t("eyebrow")}
            </motion.p>
            <WordReveal
              as="h1"
              text={t("name")}
              className="font-display text-[clamp(3.75rem,11vw,9.5rem)] leading-[0.95] tracking-[-0.015em] text-bone-100"
              stagger={0.08}
              delay={0.15}
              duration={0.8}
            />
            <div className="relative mt-8 w-full overflow-hidden md:w-[72%]">
              <motion.div
                initial={prefersReduced ? {} : { scaleX: 0 }}
                animate={prefersReduced ? {} : { scaleX: 1 }}
                transition={{
                  duration: 1.4,
                  ease: [0.19, 1, 0.22, 1],
                  delay: 0.9,
                }}
                className="h-px w-full origin-left bg-gold-300/65"
              />
              <span
                aria-hidden="true"
                className="animate-rule-shimmer pointer-events-none absolute inset-y-0 left-0 block h-px w-1/3"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(230,207,149,0.9), transparent)",
                }}
              />
            </div>
          </div>

          {/* Lede + CTAs */}
          <div className="md:col-span-7 md:col-start-6">
            <motion.p
              initial={prefersReduced ? {} : { opacity: 0, y: 24 }}
              animate={prefersReduced ? {} : { opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                ease: [0.19, 1, 0.22, 1],
                delay: 1.05,
              }}
              className="max-w-[48ch] font-serif text-[1.1rem] leading-[1.7] text-bone-100/80 md:text-[1.2rem]"
            >
              {t("lede")}
            </motion.p>

            <motion.div
              initial={prefersReduced ? {} : { opacity: 0, y: 12 }}
              animate={prefersReduced ? {} : { opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                ease: [0.19, 1, 0.22, 1],
                delay: 1.2,
              }}
              className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4"
            >
              <Link
                href="/services"
                className="group caps-lg link-rule inline-flex items-center gap-3 text-bone-100"
              >
                <span>{t("cta.services")}</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-500 ease-quill group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5"
                >
                  →
                </span>
              </Link>
              <Link
                href="/contact"
                className="group caps-lg link-rule inline-flex items-center gap-3 text-bone-100"
              >
                <span>{t("cta.contact")}</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-500 ease-quill group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5"
                >
                  →
                </span>
              </Link>
            </motion.div>
          </div>

          {/* Metadata gutter block (right) — desktop only, absolutely positioned so it doesn't force an extra grid row */}
          <motion.div
            initial={prefersReduced ? {} : { opacity: 0 }}
            animate={prefersReduced ? {} : { opacity: 1 }}
            transition={{
              duration: 1,
              ease: [0.19, 1, 0.22, 1],
              delay: 1.35,
            }}
            className="pointer-events-none absolute bottom-0 right-0 hidden md:flex md:flex-col md:items-end"
          >
            <span className="caps-vertical animate-breathe text-gold-200/90">
              01 — {t("eyebrow")}
            </span>
          </motion.div>
        </div>

        {/* Bottom contact strip */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: prefersReduced ? 0 : 0.08,
                delayChildren: prefersReduced ? 0 : 1.4,
              },
            },
          }}
          className="mt-20 grid grid-cols-1 gap-6 border-t border-gold-300/30 pt-8 md:mt-16 md:grid-cols-12"
        >
          {contactItems.map((item, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: prefersReduced
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 14 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.9, ease: [0.19, 1, 0.22, 1] },
                },
              }}
              className={item.className}
            >
              <p className="caps-sm text-bone-100/55">{item.label}</p>
              <p className="mt-2 font-serif text-[0.98rem] leading-[1.6] text-bone-100/90">
                {item.body}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
