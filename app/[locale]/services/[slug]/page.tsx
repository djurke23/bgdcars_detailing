import { CalendarDays, Check, Clock, Euro, Users } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BeforeAfterTabs } from "@/components/sections/BeforeAfter";
import { CtaBlock } from "@/components/sections/CtaBlock";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { buttonClasses } from "@/components/ui/button-styles";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { WhatsappIcon } from "@/components/ui/SocialIcons";
import { gallery } from "@/data/gallery";
import { getService, services } from "@/data/services";
import { whatsappLink } from "@/data/site";
import { l } from "@/data/types";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { breadcrumbJsonLd, businessId } from "@/lib/jsonld";
import { absoluteUrl, buildMetadata, localizedPath } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => services.map((s) => ({ locale, slug: s.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  const city = locale === "en" ? "Belgrade" : "Beograd";
  return buildMetadata({
    locale,
    href: { pathname: "/services/[slug]", params: { slug } },
    title: `${l(service.title, locale)} ${city}`,
    description: l(service.short, locale),
    image: service.image,
  });
}

export default async function ServicePage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const service = getService(slug);
  if (!service) notFound();

  const t = await getTranslations("services");
  const tc = await getTranslations("common");
  const tn = await getTranslations("nav");
  const title = l(service.title, locale);
  const images = service.galleryCategory ? gallery.filter((g) => g.category === service.galleryCategory).slice(0, 3) : [];
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const price = service.priceFrom
    ? service.fixedPrice
      ? `€${service.priceFrom}`
      : tc("priceFrom", { price: service.priceFrom })
    : tc("onRequest");
  const url = absoluteUrl(localizedPath(locale, { pathname: "/services/[slug]", params: { slug } }));

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={title} subtitle={l(service.short, locale)} image={service.image} imageAlt={title}>
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 text-sm text-white backdrop-blur">
            <Euro aria-hidden="true" className="size-4 text-accent-text" />
            {price}
          </span>
          <span className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 text-sm text-white backdrop-blur">
            <Clock aria-hidden="true" className="size-4 text-accent-text" />
            {l(service.duration, locale)}
          </span>
        </div>
      </PageHero>

      <Section className="pt-4 sm:pt-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-16 lg:col-span-7">
            <Reveal>
              <h2 className="text-4xl sm:text-5xl">{t("whatIs")}</h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-neutral-400">
                {l(service.intro, locale).map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </Reveal>

            <Reveal>
              <h2 className="text-4xl sm:text-5xl">{t("includes")}</h2>
              <ol className="mt-8 space-y-3">
                {l(service.includes, locale).map((step, i) => (
                  <li key={step} className="flex items-start gap-4 rounded-2xl border border-line bg-ink-2 p-5">
                    <span className="font-display grid size-9 shrink-0 place-items-center rounded-full bg-accent text-lg text-white">{i + 1}</span>
                    <span className="pt-1.5 text-neutral-200">{step}</span>
                  </li>
                ))}
              </ol>
            </Reveal>

            {service.process && (
              <Reveal>
                <h2 className="text-4xl sm:text-5xl">{t("process")}</h2>
                <ol className="mt-8 grid gap-4 sm:grid-cols-3">
                  {l(service.process, locale).map((p) => (
                    <li key={p.title} className="rounded-2xl border border-line bg-ink-2 p-6">
                      <CalendarDays aria-hidden="true" className="size-6 text-accent-text" />
                      <h3 className="mt-4 text-3xl">{p.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-neutral-400">{p.text}</p>
                    </li>
                  ))}
                </ol>
              </Reveal>
            )}

            {service.beforeAfter && (
              <Reveal>
                <h2 className="mb-8 text-4xl sm:text-5xl">{t("beforeAfter")}</h2>
                <BeforeAfterTabs only={[service.beforeAfter]} />
              </Reveal>
            )}
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-28 space-y-6 rounded-3xl border border-line bg-ink-2 p-7 sm:p-8">
              <dl className="space-y-6">
                <div>
                  <dt className="text-xs font-semibold tracking-[0.25em] text-neutral-400 uppercase">{t("price")}</dt>
                  <dd className="font-display mt-1 text-5xl text-white">{price}</dd>
                </div>
                <div className="border-t border-line pt-6">
                  <dt className="flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-neutral-400 uppercase">
                    <Clock aria-hidden="true" className="size-5 shrink-0 text-accent-text" />
                    {t("duration")}
                  </dt>
                  <dd className="mt-2 pl-8 text-white">{l(service.duration, locale)}</dd>
                </div>
                <div className="border-t border-line pt-6">
                  <dt className="flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-neutral-400 uppercase">
                    <Users aria-hidden="true" className="size-5 shrink-0 text-accent-text" />
                    {t("forWhom")}
                  </dt>
                  <dd className="mt-2 pl-8 leading-relaxed text-neutral-300">{l(service.forWhom, locale)}</dd>
                </div>
              </dl>
              {service.benefits && (
                <div className="border-t border-line pt-6">
                  <h2 className="font-sans text-xs font-semibold tracking-[0.25em] text-neutral-400 uppercase">{t("benefits")}</h2>
                  <ul className="mt-4 space-y-2.5">
                    {l(service.benefits, locale).map((b) => (
                      <li key={b} className="flex items-start gap-3 text-sm text-neutral-200">
                        <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-text" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="flex flex-col gap-3 border-t border-line pt-6">
                <Link href={{ pathname: "/contact", query: { service: service.slug } }} className={buttonClasses("primary", "lg", "w-full")}>
                  {tc("book")}
                </Link>
                <a href={whatsappLink(`${title} — ${tc("book")}`)} target="_blank" rel="noopener noreferrer" className={buttonClasses("outline", "lg", "w-full")}>
                  <WhatsappIcon size={18} />
                  {tc("whatsapp")}
                </a>
                <Link href="/pricing" className="pt-1 text-center text-sm text-neutral-400 underline-offset-4 hover:text-white hover:underline">
                  {t("viewInPricing")}
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      {images.length > 0 && (
        <Section tone="raised" aria-labelledby="svc-gallery">
          <div className="flex items-end justify-between gap-6">
            <h2 id="svc-gallery" className="text-4xl sm:text-5xl">
              {t("gallery")}
            </h2>
            <Link href="/gallery" className="text-sm font-semibold text-white underline-offset-4 hover:underline">
              {tn("gallery")} →
            </Link>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {images.map((img) => (
              <li key={img.src} className="shine relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
                <Image src={img.src} alt={l(img.alt, locale)} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section aria-labelledby="related-title">
        <div className="flex items-end justify-between gap-6">
          <h2 id="related-title" className="text-4xl sm:text-5xl">
            {t("related")}
          </h2>
          <Link href="/services" className="text-sm font-semibold text-white underline-offset-4 hover:underline">
            {t("back")} →
          </Link>
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((s) => (
            <li key={s.slug}>
              <ServiceCard service={s} />
            </li>
          ))}
        </ul>
      </Section>

      <CtaBlock title={t("ctaTitle", { service: title })} subtitle={t("ctaText")} />

      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: title,
            description: l(service.short, locale),
            serviceType: title,
            url,
            image: absoluteUrl(service.image),
            provider: { "@id": businessId },
            areaServed: { "@type": "City", name: locale === "en" ? "Belgrade" : "Beograd" },
            ...(service.priceFrom
              ? {
                  offers: {
                    "@type": "Offer",
                    priceCurrency: "EUR",
                    price: service.priceFrom,
                    ...(service.fixedPrice ? {} : { priceSpecification: { "@type": "PriceSpecification", priceCurrency: "EUR", minPrice: service.priceFrom } }),
                  },
                }
              : {}),
          },
          breadcrumbJsonLd([
            { name: tn("home"), url: absoluteUrl(localizedPath(locale, "/")) },
            { name: tn("services"), url: absoluteUrl(localizedPath(locale, "/services")) },
            { name: title, url },
          ]),
        ]}
      />
    </>
  );
}
