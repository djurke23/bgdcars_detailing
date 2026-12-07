import { useLocale, useTranslations } from "next-intl";
import { Counter } from "@/components/ui/Counter";
import { Section } from "@/components/ui/Section";
import { stats } from "@/data/site";
import { l } from "@/data/types";
import type { Locale } from "@/i18n/routing";

export function Stats() {
  const t = useTranslations("home.stats");
  const locale = useLocale() as Locale;
  return (
    <Section tone="raised" aria-labelledby="stats-title" className="relative overflow-hidden py-16 sm:py-20">
      <h2 id="stats-title" className="sr-only">
        {t("title")}
      </h2>
      <div aria-hidden="true" className="absolute top-1/2 left-1/2 -z-0 h-64 w-[48rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[100px]" />
      <dl className="relative grid grid-cols-2 gap-y-12 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label.sr} className="flex flex-col items-center border-line text-center lg:border-l lg:first:border-l-0">
            <dt className="order-2 mt-3 text-xs font-semibold tracking-[0.25em] text-neutral-400 uppercase">{l(s.label, locale)}</dt>
            <dd className="font-display order-1 text-6xl leading-none text-white sm:text-7xl">
              <Counter value={s.value} suffix={s.suffix} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
