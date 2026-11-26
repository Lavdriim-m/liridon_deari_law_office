import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { HomeHero } from "@/components/HomeHero";
import { HomePhilosophy } from "@/components/HomePhilosophy";
import { HomeAreas } from "@/components/HomeAreas";
import { HomeClosing } from "@/components/HomeClosing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  return {
    title: t("name"),
    description: t("lede"),
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <HomeHero />
      <HomePhilosophy />
      <HomeAreas />
      <HomeClosing />
    </>
  );
}
