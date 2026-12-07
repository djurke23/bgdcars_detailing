import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import type { Service } from "@/data/services";
import { l } from "@/data/types";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

export function ServiceCard({ service, headingLevel = "h3" }: { service: Service; headingLevel?: "h2" | "h3" }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("common");
  const Heading = headingLevel;
  const title = l(service.title, locale);

  return (
    <article className="group shine relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-ink-2 transition-colors duration-500 hover:border-white/15">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={service.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-2 via-ink-2/20 to-transparent" />
        <span className="absolute top-4 left-4 grid size-11 place-items-center rounded-full border border-white/10 bg-ink/70 text-accent-text backdrop-blur">
          <ServiceIcon name={service.icon} className="size-5" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <Heading className="text-3xl">
          <Link href={{ pathname: "/services/[slug]", params: { slug: service.slug } }} className="after:absolute after:inset-0 after:z-[3]">
            {title}
          </Link>
        </Heading>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-400">{l(service.short, locale)}</p>
        <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
          <p className="text-sm text-neutral-400">
            {service.priceFrom ? (
              <>
                {!service.fixedPrice && `${t("from")} `}
                <span className="font-display text-2xl text-white">€{service.priceFrom}</span>
              </>
            ) : (
              <span className="text-white">{t("onRequest")}</span>
            )}
          </p>
          <span className="flex items-center gap-1 text-xs font-semibold tracking-wider text-neutral-300 uppercase transition-colors group-hover:text-white">
            {t("details")}
            <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
