import { priceGroups } from "@/data/pricing";
import { site } from "@/data/site";
import { l } from "@/data/types";
import type { Locale } from "@/i18n/routing";
import { absoluteUrl, siteUrl } from "./seo";

export const businessId = `${siteUrl}/#business`;

export function businessJsonLd(locale: Locale) {
  const offers = priceGroups.flatMap((g) =>
    g.items.map((item) => {
      const p = item.price;
      const min = p.type === "bySize" ? p.small : p.amount;
      const max = p.type === "bySize" ? p.large : undefined;
      return {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: l(item.name, locale) },
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "EUR",
          minPrice: min,
          ...(max ? { maxPrice: max } : {}),
        },
      };
    }),
  );

  return {
    "@context": "https://schema.org",
    "@type": "AutoWash",
    "@id": businessId,
    name: site.name,
    alternateName: site.legalName,
    url: absoluteUrl(`/${locale}`),
    image: absoluteUrl(site.ogImage),
    logo: absoluteUrl("/icon.png"),
    telephone: site.phoneHref.replace("tel:", ""),
    email: site.email,
    priceRange: "€€",
    currenciesAccepted: "EUR, RSD",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: locale === "en" ? site.address.cityEn : site.address.city,
      ...(site.address.postalCode ? { postalCode: site.address.postalCode } : {}),
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: site.mapsUrl,
    areaServed: [
      { "@type": "City", name: locale === "en" ? "Belgrade" : "Beograd" },
      { "@type": "AdministrativeArea", name: locale === "en" ? "Čukarica" : "Čukarica" },
      { "@type": "Place", name: locale === "en" ? "Železnik" : "Železnik" },
      { "@type": "Place", name: locale === "en" ? "Banovo brdo" : "Banovo brdo" },
      { "@type": "Place", name: locale === "en" ? "Vidikovac" : "Vidikovac" },
      { "@type": "AdministrativeArea", name: locale === "en" ? "New Belgrade" : "Novi Beograd" },
      { "@type": "AdministrativeArea", name: locale === "en" ? "Zemun" : "Zemun" },
      { "@type": "AdministrativeArea", name: locale === "en" ? "Savski venac" : "Savski venac" },
      { "@type": "AdministrativeArea", name: locale === "en" ? "Voždovac" : "Voždovac" },
    ],
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: site.hours.days, opens: site.hours.opens, closes: site.hours.closes },
    ],
    sameAs: [site.social.instagram, site.social.tiktok, site.social.youtube],
    ...(site.rating.count
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: site.rating.value,
            reviewCount: site.rating.count,
            bestRating: 5,
          },
        }
      : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: locale === "en" ? "Car detailing services" : "Usluge auto detailinga",
      itemListElement: offers,
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: item.url })),
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
}
