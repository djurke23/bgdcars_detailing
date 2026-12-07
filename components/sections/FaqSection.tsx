import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Accordion } from "@/components/ui/Accordion";
import { JsonLd } from "@/components/ui/JsonLd";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faq } from "@/data/faq";
import { l } from "@/data/types";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { faqJsonLd } from "@/lib/jsonld";

export function FaqSection({ limit, title, showMore = false }: { limit?: number; title?: string; showMore?: boolean }) {
  const t = useTranslations("home.faq");
  const locale = useLocale() as Locale;
  const items = (limit ? faq.slice(0, limit) : faq).map((f) => ({ q: l(f.q, locale), a: l(f.a, locale) }));

  return (
    <Section aria-labelledby="faq-title" id="faq">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading id="faq-title" eyebrow={t("eyebrow")} title={title ?? t("title")} />
          {showMore && (
            <Link href={{ pathname: "/services", hash: "faq" }} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white underline-offset-4 hover:underline">
              {t("more")}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          )}
        </div>
        <div className="lg:col-span-8">
          <Accordion items={items} />
        </div>
      </div>
      <JsonLd data={faqJsonLd(items)} />
    </Section>
  );
}
