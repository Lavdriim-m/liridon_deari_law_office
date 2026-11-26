"use client";

import { useTranslations } from "next-intl";
import { GoldRule } from "./GoldRule";
import { Reveal } from "./Reveal";

export function ContactColophon() {
  const t = useTranslations("contact");
  const tCard = useTranslations("contact.card");

  return (
    <section
      className="relative overflow-hidden bg-ink-900 text-bone-100"
      data-ground="ink"
    >
      <div className="relative mx-auto max-w-edition px-6 pt-10 md:px-10 md:pt-14">
        <div className="grid grid-cols-1 gap-y-10 md:grid-cols-12 md:gap-x-10">
          <aside className="md:col-span-4">
            <p className="caps-sm text-gold-200">N° 05</p>
            <GoldRule className="mt-3 w-16" />
            <p className="caps-sm mt-3 text-bone-100/55">{t("eyebrow")}</p>
          </aside>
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
        <div className="grid grid-cols-1 md:grid-cols-12 md:gap-10">
          <GoldRule className="mb-6 md:col-span-12" />
          <div className="md:col-span-4">
            <p className="caps-sm text-gold-200">{tCard("phoneLabel")}</p>
            <p className="mt-4 font-display text-[clamp(1.5rem,2.5vw,2rem)] leading-[1.15] text-bone-100">
              <a
                href={`tel:${tCard("phone").replace(/\s/g, "")}`}
                className="link-draw"
              >
                {tCard("phone")}
              </a>
            </p>
          </div>
          <div className="mt-10 md:col-span-4 md:mt-0">
            <p className="caps-sm text-gold-200">{tCard("emailLabel")}</p>
            <p className="mt-4 break-all font-display text-[clamp(1.25rem,2.15vw,1.75rem)] leading-[1.2] text-bone-100">
              <a href={`mailto:${tCard("email")}`} className="link-draw">
                {tCard("email")}
              </a>
            </p>
          </div>
          <div className="mt-10 md:col-span-4 md:mt-0">
            <p className="caps-sm text-gold-200">{tCard("addressLabel")}</p>
            <address className="mt-4 not-italic font-serif text-[1rem] leading-[1.7] text-bone-100/90">
              {tCard("addressLine1")}
              <br />
              {tCard("addressLine2")}
              <br />
              {tCard("addressLine3")}
            </address>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 border-t border-gold-300/30 pt-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="caps-sm text-gold-200">{tCard("hoursLabel")}</p>
          </div>
          <dl className="mt-4 space-y-2 font-serif text-[1rem] text-bone-100/90 md:col-span-8 md:mt-0">
            <div className="flex items-baseline justify-between gap-6 border-b border-gold-300/15 pb-2">
              <dt>{tCard("hoursWeekdays").split("·")[0]?.trim()}</dt>
              <dd>{tCard("hoursWeekdays").split("·")[1]?.trim()}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-6 border-b border-gold-300/15 pb-2">
              <dt>{tCard("hoursSaturday").split("·")[0]?.trim()}</dt>
              <dd className="text-bone-100/70">
                {tCard("hoursSaturday").split("·")[1]?.trim()}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-6">
              <dt>{tCard("hoursSunday").split("·")[0]?.trim()}</dt>
              <dd className="text-bone-100/55">
                {tCard("hoursSunday").split("·")[1]?.trim()}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
