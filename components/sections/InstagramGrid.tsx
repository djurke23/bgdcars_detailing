import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { buttonClasses } from "@/components/ui/button-styles";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { gallery } from "@/data/gallery";
import { reels, site } from "@/data/site";
import { l } from "@/data/types";
import type { Locale } from "@/i18n/routing";
import { ReelsCarousel } from "./ReelsCarousel";

export function InstagramGrid() {
  const t = useTranslations("home.instagram");
  const tc = useTranslations("common");
  const locale = useLocale() as Locale;
  const items = gallery.slice(0, 6);
  const follow = t("follow", { handle: site.social.instagramHandle });

  return (
    <Section tone="raised" aria-labelledby="ig-title">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading id="ig-title" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
        <a
          href={site.social.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${follow} ${tc("newTab")}`}
          className={buttonClasses("outline", "md", "shrink-0 self-start md:self-auto")}
        >
          <InstagramIcon size={18} />
          {follow}
        </a>
      </div>
      <ul className="mt-12 grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3">
        {items.map((img) => (
          <li key={img.src}>
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group shine relative block aspect-square overflow-hidden rounded-2xl bg-ink-3"
            >
              <Image
                src={img.src}
                alt={l(img.alt, locale)}
                fill
                sizes="(min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-ink/0 text-white opacity-0 transition-all duration-300 group-hover:bg-ink/50 group-hover:opacity-100">
                <InstagramIcon size={32} />
              </span>
            </a>
          </li>
        ))}
      </ul>

      {/* Reels / TikTok video transformacije */}
      <div className="mt-14 border-t border-line pt-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] text-accent-text uppercase">
              {locale === "sr" ? "Reels & TikTok" : "Reels & TikTok"}
            </p>
            <h3 className="mt-2 text-2xl sm:text-3xl">
              {locale === "sr" ? "Video transformacije iz studija" : "Studio video transformations"}
            </h3>
          </div>
          <a
            href={site.social.tiktok}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses("ghost", "sm", "self-start sm:self-auto")}
          >
            {locale === "sr" ? "Prati na TikToku" : "Follow on TikTok"}
          </a>
        </div>
        <ReelsCarousel items={reels.map((r) => ({ id: r.id, title: l(r.title, locale), poster: r.poster, video: r.video, url: r.url, platform: r.platform }))} />
      </div>
    </Section>
  );
}
