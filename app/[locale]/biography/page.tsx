import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { BiographyTimeline } from "@/components/BiographyTimeline";
import { LogoMark } from "@/components/LogoMark";
import { Link } from "@/lib/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "biography" });
  return {
    title: t("title"),
    description: t("lead"),
  };
}

export default async function BiographyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "biography" });

  return (
    <div id="main">
      <header className="mx-auto max-w-[1360px] px-6 pb-16 pt-36 md:px-10 md:pb-24 md:pt-44">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-7 md:col-start-2">
            <h1 className="font-display text-[clamp(3rem,9vw,7rem)] leading-[0.92] text-ink-900">
              {t("title")}
            </h1>
            <div className="mt-6 flex items-center gap-4">
              <span
                aria-hidden="true"
                className="block h-[1px] w-16 bg-brass-300"
              />
              <span className="caps-sm text-brass-300">{t("eyebrow")}</span>
            </div>
            <p className="mt-10 max-w-[56ch] font-serif text-[1.125rem] leading-[1.75] text-ink-900/85">
              {t("lead")}
            </p>
          </div>
          <div className="md:col-span-3 md:col-start-10">
            <div className="flex flex-col items-start gap-4 border-l border-brass-300/40 pl-5 md:items-center md:border-l-0 md:pl-0">
              <LogoMark size={88} />
              <span
                aria-hidden="true"
                className="block h-[1px] w-16 bg-brass-300/60"
              />
              <p className="caps-sm max-w-[22ch] text-ink-900/60">
                {t("note")}
              </p>
            </div>
          </div>
        </div>
      </header>

      <BiographyTimeline />

      <section className="mx-auto max-w-[1360px] border-t border-brass-300/30 px-6 py-24 md:px-10 md:py-32">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-7 md:col-start-2">
            <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.15] text-ink-900">
              <em className="italic">{t("cta.title")}</em>
            </h2>
            <Link
              href="/contact"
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
