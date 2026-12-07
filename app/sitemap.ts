import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { routing } from "@/i18n/routing";
import { getAllPosts } from "@/lib/blog";
import { absoluteUrl, localizedPath } from "@/lib/seo";

type Href = Parameters<typeof localizedPath>[1];

function entry(href: Href, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"], lastModified?: string) {
  const languages = Object.fromEntries(routing.locales.map((l) => [l, absoluteUrl(localizedPath(l, href))]));
  return routing.locales.map((locale) => ({
    url: absoluteUrl(localizedPath(locale, href)),
    lastModified: lastModified ? new Date(lastModified) : new Date(),
    changeFrequency,
    priority,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: [Href, number][] = [
    ["/", 1],
    ["/services", 0.9],
    ["/pricing", 0.9],
    ["/contact", 0.9],
    ["/gallery", 0.7],
    ["/about", 0.7],
    ["/club", 0.6],
    ["/blog", 0.6],
  ];

  // Blog slugovi su isti na oba jezika
  const posts = getAllPosts(routing.defaultLocale);

  return [
    ...staticPages.flatMap(([href, p]) => entry(href, p, "monthly")),
    ...services.flatMap((s) => entry({ pathname: "/services/[slug]", params: { slug: s.slug } }, 0.8, "monthly")),
    ...posts.flatMap((post) => entry({ pathname: "/blog/[slug]", params: { slug: post.slug } }, 0.5, "yearly", post.date)),
  ];
}
