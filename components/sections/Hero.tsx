import { BadgeCheck, ChevronDown } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { buttonClasses } from "@/components/ui/button-styles";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";
import { Link } from "@/i18n/navigation";

export function Hero() {
  const t = useTranslations("home.hero");
  const tc = useTranslations("common");
  const badges = [t("badge1"), t("badge2"), t("badge3")];

  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden pt-28 pb-16 sm:items-center sm:pb-24">
      {site.hero.video ? (
        <video
          className="absolute inset-0 -z-20 size-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={site.hero.image}
          aria-hidden="true"
        >
          <source src={site.hero.video} type="video/mp4" />
        </video>
      ) : (
        <Image src={site.hero.image} alt={t("imageAlt")} fill priority fetchPriority="high" sizes="100vw" quality={75} className="animate-hero-zoom -z-20 object-cover object-[50%_58%]" />
      )}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/40 to-transparent" />

      <Container>
        <div className="max-w-3xl">
          <p className="animate-fade-up mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[0.7rem] font-semibold tracking-[0.3em] text-neutral-200 uppercase backdrop-blur">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent shadow-[0_0_12px_2px_rgba(225,6,0,0.8)]" />
            {t("eyebrow")}
          </p>
          <h1 className="animate-fade-up text-gradient text-[3.6rem] leading-[0.88] [animation-delay:80ms] sm:text-8xl lg:text-[8.5rem]">
            {t("title")}
          </h1>
          <p className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-neutral-300 [animation-delay:160ms] sm:text-lg">
            {t("subtitle")}
          </p>
          <ul className="animate-fade-up mt-8 flex flex-wrap gap-x-6 gap-y-3 [animation-delay:240ms]">
            {badges.map((b) => (
              <li key={b} className="flex items-center gap-2 text-sm text-neutral-200">
                <BadgeCheck aria-hidden="true" className="size-4 text-accent-text" />
                {b}
              </li>
            ))}
          </ul>
          <div className="animate-fade-up mt-10 flex flex-col gap-3 [animation-delay:320ms] sm:flex-row">
            <Link href="/contact" className={buttonClasses("primary", "lg")}>
              {tc("book")}
            </Link>
            <Link href="/pricing" className={buttonClasses("outline", "lg", "backdrop-blur")}>
              {tc("viewPricing")}
            </Link>
          </div>
        </div>
      </Container>

      <a
        href="#brands"
        aria-label={t("scroll")}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-neutral-400 transition-colors hover:text-white sm:block"
      >
        <ChevronDown aria-hidden="true" className="size-6 animate-bounce" />
      </a>
    </section>
  );
}
