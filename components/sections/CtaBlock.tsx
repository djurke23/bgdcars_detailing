import { MessageSquare, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { buttonClasses } from "@/components/ui/button-styles";
import { Container } from "@/components/ui/Container";
import { InstagramIcon, ViberIcon, WhatsappIcon } from "@/components/ui/SocialIcons";
import { site, smsLink, viberLink, whatsappLink } from "@/data/site";
import { Link } from "@/i18n/navigation";

export function CtaBlock({ title, subtitle }: { title?: string; subtitle?: string }) {
  const t = useTranslations("home.cta");
  const tc = useTranslations("common");
  return (
    <section className="py-20 sm:py-28" aria-labelledby="cta-title">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#1a0000] via-ink-2 to-ink px-6 py-16 text-center sm:px-16 sm:py-24">
          <div aria-hidden="true" className="absolute -top-24 left-1/2 -z-10 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-accent/30 blur-[120px]" />
          <div aria-hidden="true" className="glow-line absolute inset-x-0 top-0 h-px" />
          <h2 id="cta-title" className="mx-auto max-w-3xl text-5xl leading-[0.92] sm:text-7xl">
            {title ?? t("title")}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-neutral-300">{subtitle ?? t("subtitle")}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className={buttonClasses("primary", "lg")}>
              {t("button")}
            </Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={buttonClasses("outline", "lg")}>
              <WhatsappIcon size={18} />
              {tc("whatsapp")}
            </a>
            <a href={viberLink()} className={buttonClasses("outline", "lg")}>
              <ViberIcon size={18} />
              {tc("viber")}
            </a>
            <a href={smsLink()} className={buttonClasses("outline", "lg", "hidden sm:inline-flex")}>
              <MessageSquare aria-hidden="true" className="size-4" />
              {tc("sms")}
            </a>
            <a href={site.social.instagramDm} target="_blank" rel="noopener noreferrer" className={buttonClasses("outline", "lg", "hidden sm:inline-flex")}>
              <InstagramIcon size={18} />
              {tc("instagramDm")}
            </a>
            <a href={site.phoneHref} className={buttonClasses("ghost", "lg")}>
              <Phone aria-hidden="true" className="size-4" />
              {site.phone}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
