import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CtaBlock } from "@/components/sections/CtaBlock";
import { FaqSection } from "@/components/sections/FaqSection";
import { Process } from "@/components/sections/Process";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { services } from "@/data/services";
import type { Locale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.services" });
  return buildMetadata({ locale, href: "/services", title: t("title"), description: t("description") });
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("services");

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} image="/images/services/poliranje.jpg" />
      <Section className="pt-4 sm:pt-8" aria-label={t("title")}>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={(i % 3) * 0.08}>
              <ServiceCard service={s} headingLevel="h2" />
            </Reveal>
          ))}
        </ul>
      </Section>
      <Process />
      <FaqSection title={t("faqTitle")} />
      <CtaBlock />
    </>
  );
}
