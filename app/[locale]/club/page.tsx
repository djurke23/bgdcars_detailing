import { Award, Camera, Car, Check, Gift, Heart, Megaphone, Percent, Users } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buttonClasses } from "@/components/ui/button-styles";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InstagramIcon, WhatsappIcon, socialIcons } from "@/components/ui/SocialIcons";
import { clubLinks, clubPhotos } from "@/data/club";
import { site, whatsappLink } from "@/data/site";
import { l } from "@/data/types";
import type { Locale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.club" });
  return buildMetadata({ locale, href: "/club", title: t("title"), description: t("description"), image: clubPhotos[0].src });
}

const pillars = [
  { key: "p1", Icon: Car },
  { key: "p2", Icon: Camera },
  { key: "p3", Icon: Heart },
] as const;

const benefits = [
  { key: "b1", Icon: Award },
  { key: "b2", Icon: Users },
  { key: "b3", Icon: Percent },
  { key: "b4", Icon: Gift },
] as const;

export default async function ClubPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("club");
  const tc = await getTranslations("common");

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

      <Section className="pt-4 sm:pt-8" aria-labelledby="club-intro">
        <h2 id="club-intro" className="sr-only">
          {t("title")}
        </h2>
        <p className="max-w-3xl text-xl leading-relaxed text-neutral-300 sm:text-2xl">{t("intro")}</p>
        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {pillars.map(({ key, Icon }, i) => (
            <Reveal as="li" key={key} delay={i * 0.08} className="shine rounded-3xl border border-line bg-ink-2 p-8">
              <Icon aria-hidden="true" className="size-8 text-accent-text" />
              <h3 className="mt-6 text-4xl">{t(`${key}Title`)}</h3>
              <p className="mt-3 leading-relaxed text-neutral-400">{t(`${key}Text`)}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="raised" aria-labelledby="club-photos">
        <SectionHeading id="club-photos" eyebrow={t("packEyebrow")} title={t("photosTitle")} subtitle={t("packSubtitle")} />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {clubPhotos.map((p) => (
            <li key={p.src} className="group shine overflow-hidden rounded-3xl border border-line bg-ink">
              <div className="relative aspect-[4/3] overflow-hidden bg-ink-2">
                <Image
                  src={p.src}
                  alt={l(p.alt, locale)}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="px-6 py-4 text-sm font-semibold tracking-wider text-neutral-200 uppercase">{l(p.title, locale)}</p>
            </li>
          ))}
        </ul>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ key, Icon }, i) => (
            <Reveal as="li" key={key} delay={i * 0.06} className="rounded-2xl border border-line bg-ink p-6">
              <Icon aria-hidden="true" className="size-6 text-accent-text" />
              <h3 className="mt-4 text-2xl">{t(`${key}Title`)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">{t(`${key}Text`)}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="club-join">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="rounded-3xl border border-line bg-ink-2 p-8 sm:p-10">
            <h2 id="club-join" className="text-5xl">
              {t("joinTitle")}
            </h2>
            <p className="mt-4 leading-relaxed text-neutral-400">{t("joinText")}</p>
            <a href={whatsappLink("BGD Cars Auto Klub")} target="_blank" rel="noopener noreferrer" className={buttonClasses("primary", "lg", "mt-8")}>
              <WhatsappIcon size={18} />
              {t("joinCta")}
            </a>
            <h3 className="mt-12 font-sans text-xs font-semibold tracking-[0.25em] text-neutral-400 uppercase">{t("linksTitle")}</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {clubLinks.map((link) => {
                const Icon = socialIcons[link.kind];
                return (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-line px-4 py-3 text-sm text-neutral-200 transition-colors hover:border-white/25 hover:text-white"
                    >
                      <Icon size={18} />
                      {link.label}
                      <span className="sr-only">{tc("newTab")}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div id="ads" className="relative isolate overflow-hidden rounded-3xl border border-accent/30 bg-gradient-to-br from-[#1f0000] via-ink-2 to-ink p-8 sm:p-10">
            <div aria-hidden="true" className="absolute -top-20 -right-20 -z-10 size-72 rounded-full bg-accent/25 blur-[90px]" />
            <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.3em] text-accent-text uppercase">
              <Megaphone aria-hidden="true" className="size-4" />
              {t("adsEyebrow")}
            </p>
            <h2 className="mt-4 text-5xl">{t("adsTitle")}</h2>
            <p className="mt-4 leading-relaxed text-neutral-300">{t("adsText")}</p>
            <ul className="mt-8 space-y-3">
              {(["ads1", "ads2", "ads3"] as const).map((k) => (
                <li key={k} className="flex items-start gap-3 text-neutral-200">
                  <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent-text" />
                  {t(k)}
                </li>
              ))}
            </ul>
            <a href={site.ads.url} target="_blank" rel="noopener noreferrer" className={buttonClasses("outline", "lg", "mt-10")}>
              <InstagramIcon size={18} />
              {t("adsCta")}
              <span className="sr-only">{tc("newTab")}</span>
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
