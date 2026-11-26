import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { ContactForm } from "@/components/ContactForm";
import { ContactCard } from "@/components/ContactCard";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return {
    title: t("title"),
    description: t("intro"),
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "contact" });

  return (
    <div id="main">
      <header className="mx-auto max-w-[1360px] px-6 pb-14 pt-36 md:px-10 md:pb-20 md:pt-44">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-8 md:col-start-2">
            <h1 className="font-display text-[clamp(3rem,9vw,7rem)] leading-[0.92] text-ink-900">
              <em className="italic">{t("title")}</em>
            </h1>
            <div className="mt-6 flex items-center gap-4">
              <span
                aria-hidden="true"
                className="block h-[1px] w-16 bg-brass-300"
              />
              <span className="caps-sm text-brass-300">{t("eyebrow")}</span>
            </div>
            <p className="mt-10 max-w-[56ch] font-serif text-[1.125rem] leading-[1.75] text-ink-900/85">
              {t("intro")}
            </p>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-[1360px] px-6 pb-24 md:px-10 md:pb-32">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4 md:col-start-2">
            <ContactCard />
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
