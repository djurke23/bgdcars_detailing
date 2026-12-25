import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { buttonClasses } from "@/components/ui/button-styles";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredServices } from "@/data/services";
import { Link } from "@/i18n/navigation";
import { ServiceCard } from "./ServiceCard";

export function FeaturedServices() {
  const t = useTranslations("home.services");
  const tc = useTranslations("common");
  return (
    <Section aria-labelledby="services-title">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading id="services-title" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
        <Link href="/services" className={buttonClasses("outline", "md", "shrink-0 self-start md:self-auto")}>
          {tc("allServices")}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
      <ul className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 sm:mx-0 sm:mt-14 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-3">
        {featuredServices.map((s, i) => (
          <Reveal as="li" key={s.slug} delay={(i % 3) * 0.08} className="w-[82%] shrink-0 snap-start sm:w-auto">
            <ServiceCard service={s} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
