import { Award, GraduationCap, Gem, ScanSearch } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CtaBlock } from "@/components/sections/CtaBlock";
import { Stats } from "@/components/sections/Stats";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { studioPhotos, team, teamPhoto, timeline } from "@/data/team";
import { l } from "@/data/types";
import type { Locale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.about" });
  return buildMetadata({ locale, href: "/about", title: t("title"), description: t("description"), image: teamPhoto.src });
}

const values = [
  { key: "v1", Icon: ScanSearch },
  { key: "v2", Icon: Gem },
  { key: "v3", Icon: Award },
  { key: "v4", Icon: GraduationCap },
] as const;

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

      <Section aria-labelledby="story-title">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 id="story-title" className="text-5xl sm:text-6xl">
              {t("storyTitle")}
            </h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-neutral-400">
              <p className="text-xl text-neutral-200">{t("story1")}</p>
              <p>{t("story2")}</p>
              <p>{t("story3")}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="space-y-6">
            <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-line bg-ink-2 px-8 py-12 text-center">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(225,6,0,0.16),transparent_68%)]" />
              <Image
                src="/images/brand/logo-mark.png"
                alt="BGDCARS Detailing"
                width={220}
                height={220}
                priority
                className="relative size-44 object-contain sm:size-52"
              />
            </div>
            <figure className="rounded-2xl border border-accent/30 bg-ink-2 p-6">
              <figcaption className="text-xs font-semibold tracking-[0.3em] text-accent-text uppercase">{t("missionTitle")}</figcaption>
              <blockquote className="font-display mt-2 text-3xl leading-tight text-white uppercase">{t("mission")}</blockquote>
            </figure>
          </Reveal>
        </div>

        <div className="mt-16 border-t border-line pt-12">
          <p className="text-xs font-semibold tracking-[0.3em] text-accent-text uppercase">{t("timelineEyebrow")}</p>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {timeline.map((item, i) => (
              <Reveal as="li" key={item.year} delay={i * 0.06} className="rounded-2xl border border-line bg-ink-2 p-5">
                <span className="font-display text-4xl text-accent-text">{item.year}</span>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">{l(item.title, locale)}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      <Stats />

      <Section aria-labelledby="values-title">
        <SectionHeading id="values-title" eyebrow={t("valuesEyebrow")} title={t("valuesTitle")} />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ key, Icon }, i) => (
            <Reveal as="li" key={key} delay={i * 0.08} className="shine rounded-3xl border border-line bg-ink-2 p-7">
              <Icon aria-hidden="true" className="size-8 text-accent-text" />
              <h3 className="mt-6 text-3xl">{t(`${key}Title`)}</h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-400">{t(`${key}Text`)}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="raised" aria-labelledby="team-title">
        <SectionHeading id="team-title" eyebrow={t("teamEyebrow")} title={t("teamTitle")} />
        <div className="mt-14 space-y-6">
          <Reveal className="shine relative aspect-[1024/536] overflow-hidden rounded-3xl border border-line bg-ink">
            <Image
              src={teamPhoto.src}
              alt={l(teamPhoto.alt, locale)}
              fill
              sizes="(min-width: 1024px) 1152px, 100vw"
              className="object-cover"
            />
          </Reveal>
          <ul className="grid gap-6 sm:grid-cols-2">
            {team.map((m, i) => (
              <Reveal as="li" key={`${l(m.role, locale)}-${i}`} delay={i * 0.1}>
                <article className="shine h-full rounded-3xl border border-line bg-ink p-7">
                  {m.name ? (
                    <>
                      <h3 className="text-3xl">{m.name}</h3>
                      <p className="mt-1 text-xs font-semibold tracking-[0.2em] text-accent-text uppercase">{l(m.role, locale)}</p>
                    </>
                  ) : (
                    <h3 className="text-3xl">{l(m.role, locale)}</h3>
                  )}
                  <p className="mt-4 text-sm leading-relaxed text-neutral-400">{l(m.bio, locale)}</p>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      <Section aria-labelledby="studio-title">
        <SectionHeading id="studio-title" eyebrow={t("studioEyebrow")} title={t("studioTitle")} />
        <ul className="mt-14 grid gap-4 md:grid-cols-3">
          {studioPhotos.map((p, i) => (
            <Reveal as="li" key={p.src} delay={i * 0.08} className={i === 0 ? "md:col-span-2 md:row-span-2" : ""}>
              <div className={`shine relative overflow-hidden rounded-3xl border border-line ${i === 0 ? "aspect-[4/3] md:h-full md:aspect-auto" : "aspect-[4/3]"}`}>
                <Image src={p.src} alt={l(p.alt, locale)} fill sizes={i === 0 ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 100vw"} className="object-cover" />
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <CtaBlock />
    </>
  );
}
