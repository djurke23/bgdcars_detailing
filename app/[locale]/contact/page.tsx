import { CalendarClock, Clock, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BookingForm } from "@/components/sections/BookingForm";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { InstagramIcon, ViberIcon, WhatsappIcon } from "@/components/ui/SocialIcons";
import { site, smsLink, viberLink, whatsappLink } from "@/data/site";
import { l } from "@/data/types";
import type { Locale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.contact" });
  return buildMetadata({ locale, href: "/contact", title: t("title"), description: t("description") });
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  const tc = await getTranslations("common");
  const tf = await getTranslations("footer");
  const emailEnabled = process.env.BOOKING_PROVIDER === "resend" || process.env.BOOKING_PROVIDER === "formspree";
  const city = locale === "en" ? site.address.cityEn : site.address.city;

  const cards = [
    { Icon: Phone, label: t("phone"), value: site.phone, href: site.phoneHref, external: false },
    { Icon: MessageSquare, label: t("sms"), value: site.phone, href: smsLink(), external: false },
    { Icon: WhatsappIcon, label: tc("whatsapp"), value: site.phone, href: whatsappLink(), external: true },
    { Icon: ViberIcon, label: t("viber"), value: site.phone, href: viberLink(), external: false },
    { Icon: InstagramIcon, label: t("instagram"), value: site.social.instagramHandle, href: site.social.instagramDm, external: true },
    { Icon: Mail, label: t("email"), value: site.email, href: `mailto:${site.email}`, external: false },
    { Icon: MapPin, label: t("address"), value: `${site.address.street}, ${city}`, href: site.mapsUrl, external: true },
    { Icon: Clock, label: t("hours"), value: l(site.hours.label, locale), href: null, external: false },
  ];

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

      <Section className="pt-0 sm:pt-0">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div id="booking" className="rounded-[2rem] border border-line bg-ink-2 p-6 sm:p-10">
              <h2 className="text-4xl sm:text-5xl">{t("form.title")}</h2>
              <p className="mt-3 mb-8 flex items-center gap-2 text-sm text-neutral-400">
                <CalendarClock aria-hidden="true" className="size-4 text-accent-text" />
                {t("advance")}
              </p>
              <BookingForm emailEnabled={emailEnabled} />
            </div>
          </div>

          <aside className="space-y-4 lg:col-span-5">
            <ul className="space-y-3">
              {cards.map(({ Icon, label, value, href, external }) => {
                const inner = (
                  <>
                    <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line bg-ink text-accent-text">
                      <Icon aria-hidden="true" className="size-5" size={20} />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold tracking-[0.2em] text-neutral-400 uppercase">{label}</span>
                      <span className="mt-0.5 block text-lg text-white">{value}</span>
                    </span>
                  </>
                );
                const cls = "shine flex items-center gap-4 rounded-2xl border border-line bg-ink-2 p-5";
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className={`${cls} transition-colors hover:border-white/20`}
                      >
                        {inner}
                        {external && <span className="sr-only">{tc("newTab")}</span>}
                      </a>
                    ) : (
                      <div className={cls}>{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="overflow-hidden rounded-2xl border border-line">
              <iframe
                src={site.mapsEmbedUrl}
                title={t("mapTitle")}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-80 w-full [filter:invert(90%)_hue-rotate(180deg)_grayscale(0.4)] lg:h-96"
              />
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-ink-2 py-4 text-sm font-semibold text-white hover:text-accent-text"
              >
                <MapPin aria-hidden="true" className="size-4" />
                {tf("openInMaps")}
                <span className="sr-only">{tc("newTab")}</span>
              </a>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
