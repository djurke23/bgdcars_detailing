"use client";

import { useLocale, useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { FlagEN, FlagSR } from "@/components/ui/Flags";
import { Link, usePathname } from "@/i18n/navigation";
import { routing, type AppPathname, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const meta: Record<Locale, { label: string; name: string; Flag: typeof FlagSR }> = {
  sr: { label: "SR", name: "Srpski", Flag: FlagSR },
  en: { label: "EN", name: "English", Flag: FlagEN },
};

export function LanguageSwitcher({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const t = useTranslations("common");
  const current = useLocale();
  const resolved = usePathname();
  const params: Record<string, string> = { ...useParams<Record<string, string>>() };
  delete params.locale;
  // usePathname vraća razrešenu putanju (/services/poliranje) — vraćamo je u šablon (/services/[slug])
  // da bi next-intl mogao da je prevede na drugi jezik (/usluge/poliranje).
  const pathname = Object.entries(params).reduce<string>(
    (path, [key, value]) => path.replace(new RegExp(`/${encodeURIComponent(value)}(?=/|$)`), `/[${key}]`),
    resolved,
  ) as AppPathname;

  return (
    <div role="group" aria-label={t("language")} className={cn("flex items-center rounded-full border border-white/10 p-0.5", className)}>
      {routing.locales.map((locale) => {
        const { label, name, Flag } = meta[locale];
        const active = locale === current;
        return (
          <Link
            key={locale}
            // @ts-expect-error -- params odgovaraju trenutnoj ruti (pathname i params dolaze iz iste rute)
            href={{ pathname, params }}
            locale={locale}
            hrefLang={locale}
            lang={locale}
            onClick={onNavigate}
            aria-current={active ? "true" : undefined}
            aria-label={active ? name : t("switchLanguage", { language: name })}
            className={cn(
              "flex h-8 items-center gap-1.5 rounded-full px-2.5 text-[0.7rem] font-semibold tracking-wider transition-colors",
              active ? "bg-white/10 text-white" : "text-neutral-400 hover:text-white",
            )}
          >
            <Flag className="h-3 w-[1.125rem] rounded-[2px]" />
            {label}
          </Link>
        );
      })}
    </div>
  );
}
