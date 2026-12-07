import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BeforeAfterTabs } from "./BeforeAfter";

export function BeforeAfterSection() {
  const t = useTranslations("home.beforeAfter");
  return (
    <Section aria-labelledby="ba-title">
      <SectionHeading id="ba-title" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} align="center" className="mb-12" />
      <Reveal className="mx-auto max-w-5xl">
        <BeforeAfterTabs />
      </Reveal>
    </Section>
  );
}
