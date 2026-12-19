import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CtaBlock } from "@/components/sections/CtaBlock";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { gallery, galleryCategories } from "@/data/gallery";
import { l } from "@/data/types";
import type { Locale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.gallery" });
  return buildMetadata({ locale, href: "/gallery", title: t("title"), description: t("description"), image: gallery[0].src });
}

export default async function GalleryPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("gallery");

  const items = gallery.map((g) => ({
    src: g.src,
    width: g.width,
    height: g.height,
    category: g.category,
    alt: l(g.alt, locale),
    duration: g.duration ? l(g.duration, locale) : undefined,
    packageLabel: g.packageLabel ? l(g.packageLabel, locale) : undefined,
  }));
  const categories = galleryCategories
    .filter((c) => gallery.some((g) => g.category === c.id))
    .map((c) => ({ id: c.id, label: l(c.label, locale) }));

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
      <Section className="pt-0 sm:pt-0" aria-label={t("title")}>
        <GalleryGrid items={items} categories={categories} />
      </Section>
      <CtaBlock />
    </>
  );
}
