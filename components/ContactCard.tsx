"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { LogoMark } from "./LogoMark";

export function ContactCard() {
  const t = useTranslations("contact.card");
  const prefersReduced = useReducedMotion();

  return (
    <motion.aside
      initial={prefersReduced ? {} : { opacity: 0, y: 24 }}
      whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0, margin: "0px 0px 9999px 0px" }}
      transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
      className="relative border border-brass-300/40 bg-parchment-50/70 p-8 md:p-10"
    >
      <span
        aria-hidden="true"
        className="absolute left-6 right-6 top-6 h-[1px] bg-brass-300/30"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-6 left-6 right-6 h-[1px] bg-brass-300/30"
      />
      <div className="flex items-center gap-4">
        <LogoMark size={48} />
        <div>
          <p className="caps-sm text-brass-300">{t("title")}</p>
          <p className="mt-1 font-display text-[1.375rem] leading-[1.15] text-ink-900">
            {t("name")}
          </p>
        </div>
      </div>

      <dl className="mt-10 space-y-8 font-serif text-[1.02rem] text-ink-900">
        <div>
          <dt className="caps-sm text-ink-900/55">{t("addressLabel")}</dt>
          <dd className="mt-2 leading-[1.6]">
            {t("addressLine1")}
            <br />
            {t("addressLine2")}
            <br />
            {t("addressLine3")}
          </dd>
        </div>
        <div>
          <dt className="caps-sm text-ink-900/55">{t("phoneLabel")}</dt>
          <dd className="mt-2">
            <a
              href={`tel:${t("phone").replace(/\s/g, "")}`}
              className="link-underline-draw text-ink-900 hover:text-ink-900"
            >
              {t("phone")}
            </a>
          </dd>
        </div>
        <div>
          <dt className="caps-sm text-ink-900/55">{t("emailLabel")}</dt>
          <dd className="mt-2 break-all">
            <a
              href={`mailto:${t("email")}`}
              className="link-underline-draw text-ink-900 hover:text-ink-900"
            >
              {t("email")}
            </a>
          </dd>
        </div>
        <div>
          <dt className="caps-sm text-ink-900/55">{t("hoursLabel")}</dt>
          <dd className="mt-2 space-y-1 text-ink-900/85">
            <div>{t("hoursWeekdays")}</div>
            <div>{t("hoursSaturday")}</div>
            <div>{t("hoursSunday")}</div>
          </dd>
        </div>
      </dl>
    </motion.aside>
  );
}
