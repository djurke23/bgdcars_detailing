import { ArrowUpRight, Clock } from "lucide-react";
import Image from "next/image";
import { useFormatter, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { PostMeta } from "@/lib/blog";

export function BlogCard({ post, priority = false }: { post: PostMeta; priority?: boolean }) {
  const t = useTranslations("blog");
  const format = useFormatter();
  return (
    <article className="group shine relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-ink-2 transition-colors hover:border-white/15">
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="flex items-center gap-3 text-xs text-neutral-400">
          <time dateTime={post.date}>{format.dateTime(new Date(post.date), { day: "numeric", month: "long", year: "numeric" })}</time>
          <span aria-hidden="true">•</span>
          <span className="flex items-center gap-1">
            <Clock aria-hidden="true" className="size-3.5" />
            {t("readingTime", { minutes: post.readingMinutes })}
          </span>
        </p>
        <h2 className="mt-4 text-3xl leading-none">
          <Link href={{ pathname: "/blog/[slug]", params: { slug: post.slug } }} className="after:absolute after:inset-0 after:z-[3]">
            {post.title}
          </Link>
        </h2>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-400">{post.description}</p>
        <span className="mt-6 flex items-center gap-1 text-xs font-semibold tracking-wider text-neutral-300 uppercase group-hover:text-white">
          {t("read")}
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </span>
      </div>
    </article>
  );
}
