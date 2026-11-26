import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { BiographyTimeline } from "@/components/BiographyTimeline";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "biography" });
  return { title: t("eyebrow") };
}

export default async function BiographyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <BiographyTimeline />;
}
