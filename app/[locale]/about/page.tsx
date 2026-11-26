import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { AboutEssay } from "@/components/AboutEssay";
import { AboutPrinciples } from "@/components/AboutPrinciples";
import { Link } from "@/lib/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return {
    title: t("title"),
    description: t("intro"),
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "about" });

  return (
    <div id="main">
      <header className="mx-auto max-w-[1360px] px-6 pb-14 pt-36 md:px-10 md:pb-20 md:pt-44">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-9 md:col-start-2">
            <h1 className="font-display text-[clamp(2.75rem,7vw,5.5rem)] leading-[1] text-ink-900">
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

      <AboutEssay />
      <AboutPrinciples />

      <section className="mx-auto max-w-[1360px] border-t border-brass-300/30 px-6 py-24 md:px-10 md:py-32">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-7 md:col-start-2">
            <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.15] text-ink-900">
              <em className="italic">{t("cta.title")}</em>
            </h2>
            <Link
              href="/biography"
              className="caps group mt-8 inline-flex items-center gap-3 text-ink-900 hover:text-brass-300"
            >
              <span className="link-underline-draw">{t("cta.button")}</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-500 ease-quill group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
