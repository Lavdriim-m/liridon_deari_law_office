import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { AboutEssay } from "@/components/AboutEssay";
import { AboutPrinciples } from "@/components/AboutPrinciples";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return { title: t("eyebrow") };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <AboutEssay />
      <AboutPrinciples />
    </>
  );
}
