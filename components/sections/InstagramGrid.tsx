import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { buttonClasses } from "@/components/ui/button-styles";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { gallery } from "@/data/gallery";
import { site } from "@/data/site";
import { l } from "@/data/types";
import type { Locale } from "@/i18n/routing";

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
    </Section>
  );
}
