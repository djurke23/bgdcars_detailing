import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { cache } from "react";
import { routing, type Locale } from "@/i18n/routing";

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  image: string;
  imageAlt: string;
  readingMinutes: number;
};

const root = path.join(process.cwd(), "content", "blog");

function readingMinutes(text: string) {
  const words = text.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function parse(locale: Locale, file: string) {
  const raw = fs.readFileSync(path.join(root, locale, file), "utf8");
  const { data, content } = matter(raw);
  const slug = file.replace(/\.mdx$/, "");
  const meta: PostMeta = {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    date: String(data.date ?? "1970-01-01"),
    image: String(data.image ?? "/images/og/og-default.jpg"),
    imageAlt: String(data.imageAlt ?? data.title ?? ""),
    readingMinutes: readingMinutes(content),
  };
  return { meta, content };
}

export const getAllPosts = cache((locale: Locale): PostMeta[] => {
  const dir = path.join(root, locale);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => parse(locale, f).meta)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
});

export const getPost = cache((locale: Locale, slug: string) => {
  const file = `${slug}.mdx`;
  if (!/^[a-z0-9-]+$/.test(slug) || !fs.existsSync(path.join(root, locale, file))) return null;
  return parse(locale, file);
});

export function getAllPostParams() {
  return routing.locales.flatMap((locale) => getAllPosts(locale).map((p) => ({ locale, slug: p.slug })));
}
