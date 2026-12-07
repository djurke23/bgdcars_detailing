import type { Metadata } from "next";
import { getPathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { site } from "@/data/site";

type Href = Parameters<typeof getPathname>[0]["href"];

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

export const ogLocale: Record<Locale, string> = { sr: "sr_RS", en: "en_US" };

export function absoluteUrl(path: string) {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Lokalizovana putanja sa prefiksom jezika, npr. /sr/o-nama */
export function localizedPath(locale: Locale, href: Href) {
  return getPathname({ locale, href });
}

export function alternatesFor(locale: Locale, href: Href): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = absoluteUrl(localizedPath(l, href));
  languages["x-default"] = absoluteUrl(localizedPath(routing.defaultLocale, href));
  return { canonical: absoluteUrl(localizedPath(locale, href)), languages };
}

export function buildMetadata({
  locale,
  href,
  title,
  description,
  image = site.ogImage,
  absoluteTitle = false,
  type = "website",
}: {
  locale: Locale;
  href: Href;
  title: string;
  description: string;
  image?: string;
  absoluteTitle?: boolean;
  type?: "website" | "article";
}): Metadata {
  const url = absoluteUrl(localizedPath(locale, href));
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: alternatesFor(locale, href),
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: site.name,
      locale: ogLocale[locale],
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      images: [{ url: image, width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
