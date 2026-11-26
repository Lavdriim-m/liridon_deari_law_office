import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { HomeHero } from "@/components/HomeHero";
import { HomePhilosophy } from "@/components/HomePhilosophy";
import { HomeAreas } from "@/components/HomeAreas";
import { HomeClosing } from "@/components/HomeClosing";

export const metadata: Metadata = {
  title: "Avokat Liridon Deari",
};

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
