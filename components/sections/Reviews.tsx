import { ArrowUpRight, Quote } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stars } from "@/components/ui/Stars";
import { reviews } from "@/data/reviews";
import { site } from "@/data/site";
import { l } from "@/data/types";
import type { Locale } from "@/i18n/routing";
import { ReviewsCarousel } from "./ReviewsCarousel";

function GoogleG() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.7Z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.3a12 12 0 0 0 0 10.8l4-3.1Z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9Z" />
    </svg>
  );
}

export function Reviews() {
  const t = useTranslations("home.reviews");
  const tc = useTranslations("common");
  const locale = useLocale() as Locale;

  return (
    <Section aria-labelledby="reviews-title" className="overflow-hidden">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading id="reviews-title" eyebrow={t("eyebrow")} title={t("title")} />
        <div className="flex flex-col items-start gap-2.5 md:items-end">
          <a
            href={site.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t("googleCta")} ${tc("newTab")}`}
            className="shine flex shrink-0 items-center gap-4 self-start rounded-2xl border border-line bg-ink-2 px-5 py-4 transition-colors hover:border-white/20 md:self-auto"
          >
            <GoogleG />
            <span>
              <span className="block text-sm font-semibold text-white">
                {t("googleBadge", { count: site.rating.count ?? 18 })}
              </span>
              <Stars rating={5} label={t("ratingLabel", { rating: 5 })} size={14} />
            </span>
            <ArrowUpRight aria-hidden="true" className="size-4 text-neutral-400" />
          </a>
          <a
            href={site.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-1 text-xs font-medium text-neutral-400 transition-colors hover:text-white"
          >
            {locale === "sr" ? "Već si bio kod nas? Ostavi Google recenziju" : "Already visited us? Leave a Google review"}
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </a>
        </div>
      </div>

      <ReviewsCarousel prevLabel={t("prev")} nextLabel={t("next")}>
        {reviews.map((r, i) => (
          <li key={`${r.name}-${i}`} className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]">
            <figure className="flex h-full flex-col rounded-3xl border border-line bg-ink-2 p-7">
              <div className="flex items-center justify-between">
                <Stars rating={r.rating} label={t("ratingLabel", { rating: r.rating })} />
                <Quote aria-hidden="true" className="size-8 text-white/10" />
              </div>
              <blockquote className="mt-5 flex-1 leading-relaxed text-neutral-300">“{l(r.text, locale)}”</blockquote>
              <figcaption className="mt-6 border-t border-line pt-5">
                <span className="block font-semibold text-white">{r.name}</span>
                <span className="text-sm text-neutral-400">{r.car ?? t("googleVerified")}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ReviewsCarousel>
    </Section>
  );
}
