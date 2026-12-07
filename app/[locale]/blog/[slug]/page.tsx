import { ArrowLeft, Clock } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getFormatter, getTranslations, setRequestLocale } from "next-intl/server";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { BlogCard } from "@/components/sections/BlogCard";
import { CtaBlock } from "@/components/sections/CtaBlock";
import { mdxComponents } from "@/components/sections/MdxComponents";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/ui/JsonLd";
import { Section } from "@/components/ui/Section";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getAllPostParams, getAllPosts, getPost } from "@/lib/blog";
import { breadcrumbJsonLd, businessId } from "@/lib/jsonld";
import { absoluteUrl, buildMetadata, localizedPath } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPostParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPost(locale, slug);
  if (!post) return {};
  const meta = buildMetadata({
    locale,
    href: { pathname: "/blog/[slug]", params: { slug } },
    title: post.meta.title,
    description: post.meta.description,
    image: post.meta.image,
    type: "article",
  });
  return { ...meta, openGraph: { ...meta.openGraph, type: "article", publishedTime: post.meta.date } };
}

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const post = getPost(locale, slug);
  if (!post) notFound();

  const t = await getTranslations("blog");
  const tn = await getTranslations("nav");
  const format = await getFormatter();
  const { meta, content } = post;
  const others = getAllPosts(locale).filter((p) => p.slug !== slug).slice(0, 2);
  const url = absoluteUrl(localizedPath(locale, { pathname: "/blog/[slug]", params: { slug } }));

  return (
    <>
      <article>
        <header className="relative pt-32 pb-10 sm:pt-40">
          <div aria-hidden="true" className="absolute -top-40 right-0 -z-10 size-[36rem] rounded-full bg-accent/15 blur-[120px]" />
          <Container className="max-w-4xl">
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white">
              <ArrowLeft aria-hidden="true" className="size-4" />
              {t("back")}
            </Link>
            <p className="mt-8 flex items-center gap-3 text-sm text-neutral-400">
              <time dateTime={meta.date}>{format.dateTime(new Date(meta.date), { day: "numeric", month: "long", year: "numeric" })}</time>
              <span aria-hidden="true">•</span>
              <span className="flex items-center gap-1">
                <Clock aria-hidden="true" className="size-4" />
                {t("readingTime", { minutes: meta.readingMinutes })}
              </span>
            </p>
            <h1 className="mt-4 text-5xl leading-[0.92] sm:text-7xl">{meta.title}</h1>
            <p className="mt-6 text-lg leading-relaxed text-neutral-400">{meta.description}</p>
          </Container>
        </header>
        <Container className="max-w-5xl">
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-line">
            <Image src={meta.image} alt={meta.imageAlt} fill priority sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" />
          </div>
        </Container>
        <Container className="max-w-3xl py-14 sm:py-20">
          <div className="prose prose-lg prose-invert max-w-none prose-headings:font-display prose-headings:font-normal prose-headings:tracking-wide prose-headings:uppercase prose-h2:text-4xl prose-h3:text-2xl prose-p:text-neutral-300 prose-a:text-accent-text prose-a:underline-offset-4 prose-strong:text-white prose-li:text-neutral-300 prose-li:marker:text-accent">
            <MDXRemote source={content} components={mdxComponents} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
          </div>
        </Container>
      </article>

      {others.length > 0 && (
        <Section tone="raised" aria-labelledby="more-posts" className="py-16 sm:py-20">
          <h2 id="more-posts" className="text-4xl sm:text-5xl">
            {tn("blog")}
          </h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {others.map((p) => (
              <li key={p.slug}>
                <BlogCard post={p} />
              </li>
            ))}
          </ul>
        </Section>
      )}

      <CtaBlock title={t("ctaTitle")} subtitle={t("ctaText")} />

      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: meta.title,
            description: meta.description,
            image: absoluteUrl(meta.image),
            datePublished: meta.date,
            dateModified: meta.date,
            inLanguage: locale,
            mainEntityOfPage: url,
            author: { "@type": "Organization", name: "BGDCARS Detailing", "@id": businessId },
            publisher: { "@id": businessId },
          },
          breadcrumbJsonLd([
            { name: tn("home"), url: absoluteUrl(localizedPath(locale, "/")) },
            { name: tn("blog"), url: absoluteUrl(localizedPath(locale, "/blog")) },
            { name: meta.title, url },
          ]),
        ]}
      />
    </>
  );
}
