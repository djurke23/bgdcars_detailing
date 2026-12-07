import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { BrandMarquee } from "@/components/sections/BrandMarquee";
import { CtaBlock } from "@/components/sections/CtaBlock";
import { FaqSection } from "@/components/sections/FaqSection";
import { FeaturedServices } from "@/components/sections/FeaturedServices";
import { Hero } from "@/components/sections/Hero";
import { InstagramGrid } from "@/components/sections/InstagramGrid";
import { Process } from "@/components/sections/Process";
import { Reviews } from "@/components/sections/Reviews";
import { Stats } from "@/components/sections/Stats";
import { TreatmentFinder } from "@/components/sections/TreatmentFinder";
import type { Locale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.home" });
  return buildMetadata({ locale, href: "/", title: t("title"), description: t("description"), absoluteTitle: true });
}

export default function HomePage({ params }: Props) {
  const { locale } = use(params);
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <BrandMarquee />
      <FeaturedServices />
      <Stats />
      <BeforeAfterSection />
      <Process />
      <Reviews />
      <TreatmentFinder />
      <FaqSection limit={5} showMore />
      <InstagramGrid />
      <CtaBlock />
    </>
  );
}
