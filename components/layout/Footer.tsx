import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { Container } from "@/components/ui/Container";
import { mainNav } from "@/data/navigation";
import { partners } from "@/data/partners";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { l } from "@/data/types";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

function FooterHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-5 font-sans text-xs font-semibold tracking-[0.25em] text-white uppercase">{children}</h2>;
}

export async function Footer() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();
  const year = new Date().getFullYear();
  const linkCls = "text-sm text-neutral-400 transition-colors hover:text-white";

  return (
    <footer className="relative border-t border-line bg-ink-2 pb-28 md:pb-0">
      <div aria-hidden="true" className="glow-line absolute inset-x-0 top-0 h-px opacity-60" />
      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Link href="/" className="inline-block">
            <Logo />
            <span className="sr-only"> — {t("nav.home")}</span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-neutral-400">{t("footer.about")}</p>
          <SocialLinks className="mt-6 -ml-2" size={20} />
        </div>

        <nav aria-label={t("footer.navTitle")} className="lg:col-span-2">
          <FooterHeading>{t("footer.navTitle")}</FooterHeading>
          <ul className="space-y-3">
            {mainNav.map((item) => (
              <li key={item.key}>
                <Link href={item.href} className={linkCls}>
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <FooterHeading>{t("footer.servicesTitle")}</FooterHeading>
          <ul className="space-y-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={{ pathname: "/services/[slug]", params: { slug: s.slug } }} className={linkCls}>
                  {l(s.title, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <FooterHeading>{t("footer.contactTitle")}</FooterHeading>
          <ul className="space-y-4 text-sm">
            <li>
              <a href={site.phoneHref} className={`${linkCls} flex items-center gap-3`}>
                <Phone aria-hidden="true" className="size-4 text-accent-text" />
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className={`${linkCls} flex items-center gap-3`}>
                <Mail aria-hidden="true" className="size-4 text-accent-text" />
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className={`${linkCls} flex items-start gap-3`}>
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-text" />
                <span>
                  {site.address.street}, {locale === "en" ? site.address.cityEn : site.address.city}
                  <span className="block text-xs text-neutral-400 underline-offset-4 hover:underline">{t("footer.openInMaps")}</span>
                </span>
              </a>
            </li>
            <li className="flex items-center gap-3 text-neutral-400">
              <Clock aria-hidden="true" className="size-4 text-accent-text" />
              <span>
                <span className="sr-only">{t("footer.hoursTitle")}: </span>
                {l(site.hours.label, locale)}
              </span>
            </li>
          </ul>
        </div>
      </Container>

      <Container className="grid gap-6 border-t border-line py-10 md:grid-cols-2">
        <div className="rounded-2xl border border-line bg-ink p-6">
          <h2 className="text-2xl">{t("footer.bgdCarsTitle")}</h2>
          <p className="mt-1 text-xs font-semibold tracking-[0.2em] text-accent-text uppercase">{t("footer.bgdCarsPillars")}</p>
          <p className="mt-3 text-sm leading-relaxed text-neutral-400">{t("footer.bgdCarsText")}</p>
          <Link href="/club" className="mt-4 inline-block text-sm font-semibold text-white underline-offset-4 hover:underline">
            {t("nav.club")} →
          </Link>
        </div>
        <div className="rounded-2xl border border-line bg-ink p-6">
          <h2 className="text-2xl">{t("footer.adsTitle")}</h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-400">{t("footer.adsText")}</p>
          <a
            href={site.ads.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white underline-offset-4 hover:underline"
          >
            <InstagramIcon size={16} />
            {site.ads.handle}
          </a>
        </div>
      </Container>

      <Container className="border-t border-line py-10">
        <h2 className="mb-6 text-center font-sans text-xs font-semibold tracking-[0.25em] text-neutral-400 uppercase">{t("footer.partnersTitle")}</h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {partners.map((p) => (
            <li key={p.name}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.name} ${t("common.newTab")}`}
                className="shine flex h-16 items-center justify-center rounded-xl border border-line bg-ink px-3 text-center text-xs font-semibold tracking-wider text-neutral-400 uppercase grayscale transition-colors hover:border-white/20 hover:text-white hover:grayscale-0"
              >
                {p.logo ? <Image src={p.logo} alt="" width={140} height={56} className="max-h-10 w-auto rounded object-contain" /> : p.name}
              </a>
            </li>
          ))}
        </ul>
      </Container>

      <div className="border-t border-line">
        <Container className="py-6 text-center text-xs text-neutral-400">
          <p>
            {t("footer.rights", { year })} <span aria-hidden="true">|</span> {t("footer.madeBy")}{" "}
            <a href={site.credits.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-neutral-300 hover:text-white">
              {site.credits.label}
            </a>
          </p>
        </Container>
      </div>
    </footer>
  );
}
