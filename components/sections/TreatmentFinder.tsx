"use client";

import { Check, Clock, MessageSquare, Sparkles } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { buttonClasses } from "@/components/ui/button-styles";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ViberIcon, WhatsappIcon } from "@/components/ui/SocialIcons";
import { allPriceItems, priceFor, sizeCategories } from "@/data/pricing";
import { smsLink, viberLink, whatsappLink } from "@/data/site";
import { l, VEHICLE_SIZES, type Localized, type VehicleSize } from "@/data/types";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

type SymptomId = "swirls" | "protection" | "interior" | "headlights" | "presale" | "maintenance";

const SYMPTOMS: { id: SymptomId; label: Localized; hint: Localized }[] = [
  {
    id: "swirls",
    label: { sr: "Ogrebotine i tragovi od četki", en: "Scratches & wash swirl marks" },
    hint: { sr: "Matiran lak, krugovi pod suncem", en: "Dull paint, circular swirls in sunlight" },
  },
  {
    id: "protection",
    label: { sr: "Dugotrajna zaštita i sjaj", en: "Long-term gloss & protection" },
    hint: { sr: "Lakše pranje, odbijanje vode i UV zaštita", en: "Easier washing, water beading & UV shield" },
  },
  {
    id: "interior",
    label: { sr: "Prljav enterijer i fleke", en: "Dirty interior & seat stains" },
    hint: { sr: "Dubinsko pranje sedišta, tepiha i plastike", en: "Deep extractor clean of seats, carpets & trim" },
  },
  {
    id: "headlights",
    label: { sr: "Mutni ili požuteli farovi", en: "Cloudy or yellowed headlights" },
    hint: { sr: "Slabije svetlo i loša vidljivost noću", en: "Reduced light output and poor night visibility" },
  },
  {
    id: "presale",
    label: { sr: "Priprema auta za prodaju", en: "Preparing a car for sale" },
    hint: { sr: "Maksimalan prvi utisak i veća prodajna cena", en: "Maximum first impression & higher resale value" },
  },
  {
    id: "maintenance",
    label: { sr: "Brzo osveženje i održavanje", en: "Quick refresh & maintenance" },
    hint: { sr: "Bezbedno ručno pranje i nega kabine", en: "Safe hand wash and cabin tidy-up" },
  },
];

type CuratedPackage = {
  id: string;
  badge?: Localized;
  title: Localized;
  subtitle: Localized;
  duration: Localized;
  itemIds: string[];
};

const PACKAGES: CuratedPackage[] = [
  {
    id: "refresh",
    title: { sr: "Osvežavanje & Sjaj", en: "Refresh & Gloss" },
    subtitle: {
      sr: "Idealno za vraćanje sjaja laku uz bezbedno ručno pranje i brzu zaštitu.",
      en: "Ideal for reviving paint gloss with a safe hand wash and quick sealant.",
    },
    duration: { sr: "1–2 dana", en: "1–2 days" },
    itemIds: ["polish-1", "exterior"],
  },
  {
    id: "showroom",
    badge: { sr: "Najtraženije", en: "Most popular" },
    title: { sr: "Salon & Keramika 24m", en: "Showroom & 24m Ceramic" },
    subtitle: {
      sr: "Dvoslojna korekcija ogrebotina + keramička zaštita sa efektom ogledala.",
      en: "Two-stage scratch correction + mirror-finish 24-month ceramic coating.",
    },
    duration: { sr: "2–3 dana", en: "2–3 days" },
    itemIds: ["polish-2", "ceramic-24"],
  },
  {
    id: "full",
    title: { sr: "Kompletna Transformacija", en: "Complete Transformation" },
    subtitle: {
      sr: "Spolja, iznutra i farovi — auto izlazi iz studija u salonskom stanju.",
      en: "Exterior, interior and headlights — your car leaves in showroom condition.",
    },
    duration: { sr: "3 dana", en: "3 days" },
    itemIds: ["polish-2", "ceramic-24", "deep-wash", "headlights"],
  },
];

function resolveRecommendations(selected: SymptomId[]): string[] {
  const set = new Set(selected);
  const ids: string[] = [];

  if (set.has("swirls")) ids.push("polish-2");
  else if (set.has("presale")) ids.push("polish-1");

  if (set.has("protection")) ids.push("ceramic-24");

  if (set.has("interior") || set.has("presale")) ids.push("deep-wash");
  else if (set.has("maintenance")) ids.push("interior");

  if (set.has("headlights") || set.has("presale")) ids.push("headlights");

  if (set.has("maintenance") && !set.has("swirls") && !set.has("presale")) ids.push("exterior");

  return ids.length ? ids : ["polish-2", "ceramic-24"];
}

function estimateDuration(ids: string[], locale: Locale): string {
  const hasCeramic = ids.some((id) => id.startsWith("ceramic"));
  const hasPolish = ids.some((id) => id.startsWith("polish"));
  const hasDeep = ids.includes("deep-wash");
  if (hasCeramic && hasPolish) return locale === "en" ? "2–3 days" : "2–3 dana";
  if (hasCeramic || hasPolish) return locale === "en" ? "1–2 days" : "1–2 dana";
  if (hasDeep) return locale === "en" ? "5–7 hours" : "5–7 sati";
  return locale === "en" ? "2–3 hours" : "2–3 sata";
}

export function TreatmentFinder() {
  const t = useTranslations("home.finder");
  const tc = useTranslations("common");
  const locale = useLocale() as Locale;

  const [tab, setTab] = useState<"finder" | "packages">("finder");
  const [symptoms, setSymptoms] = useState<SymptomId[]>(["swirls", "protection"]);
  const [size, setSize] = useState<VehicleSize>("medium");
  const [copiedNote, setCopiedNote] = useState(false);

  const itemMap = useMemo(() => new Map(allPriceItems.map((i) => [i.id, i])), []);

  const toggleSymptom = (id: SymptomId) => {
    setSymptoms((prev) => (prev.includes(id) ? (prev.length > 1 ? prev.filter((s) => s !== id) : prev) : [...prev, id]));
  };

  const recommendedIds = useMemo(() => resolveRecommendations(symptoms), [symptoms]);
  const recommendedItems = useMemo(
    () => recommendedIds.map((id) => itemMap.get(id)).filter((x): x is NonNullable<typeof x> => Boolean(x)),
    [recommendedIds, itemMap],
  );
  const total = useMemo(
    () => recommendedItems.reduce((sum, item) => sum + priceFor(item.price, size), 0),
    [recommendedItems, size],
  );
  const hasFrom = recommendedItems.some((item) => item.price.type === "from");
  const duration = estimateDuration(recommendedIds, locale);

  const shareText = useMemo(() => {
    const sizeLabel = l(sizeCategories[size].label, locale);
    const list = recommendedItems.map((i) => `- ${l(i.name, locale)} (€${priceFor(i.price, size)})`).join("\n");
    return locale === "en"
      ? `Hi BGD Cars Detailing! I'd like to book (${sizeLabel}):\n${list}\nEstimate: ${hasFrom ? "from " : ""}€${total}`
      : `Zdravo BGD Cars Detailing! Želim da zakažem (${sizeLabel}):\n${list}\nOkvirno: ${hasFrom ? "od " : ""}€${total}`;
  }, [locale, size, recommendedItems, hasFrom, total]);

  const handleViber = async () => {
    try {
      await navigator.clipboard?.writeText(shareText);
      setCopiedNote(true);
      setTimeout(() => setCopiedNote(false), 4000);
    } catch {
      // Clipboard je opcioni
    }
    window.location.href = viberLink();
  };

  return (
    <Section tone="raised" aria-labelledby="finder-title">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading id="finder-title" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
        <div role="tablist" aria-label={t("tabsLabel")} className="inline-flex shrink-0 self-start rounded-full border border-line bg-ink p-1 md:self-auto">
          {(["finder", "packages"] as const).map((key) => {
            const active = tab === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(key)}
                className={cn(
                  "h-10 rounded-full px-5 text-xs font-semibold tracking-[0.16em] uppercase transition-colors",
                  active ? "bg-accent text-white" : "text-neutral-400 hover:text-white",
                )}
              >
                {t(`tab_${key}`)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Biranje veličine vozila */}
      <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-xs font-semibold tracking-[0.25em] text-neutral-400 uppercase">{t("sizeLabel")}</span>
        <div role="group" aria-label={t("sizeLabel")} className="grid grid-cols-3 gap-2 sm:inline-grid sm:w-auto">
          {VEHICLE_SIZES.map((s) => {
            const active = s === size;
            return (
              <button
                key={s}
                type="button"
                aria-pressed={active}
                onClick={() => setSize(s)}
                className={cn(
                  "rounded-xl border px-4 py-2.5 text-left transition-colors",
                  active ? "border-accent bg-accent/15 text-white" : "border-line bg-ink text-neutral-400 hover:border-white/25 hover:text-white",
                )}
              >
                <span className="block text-xs font-semibold tracking-wider uppercase">{l(sizeCategories[s].short, locale)}</span>
                <span className="mt-0.5 hidden text-[11px] text-neutral-400 sm:block">{l(sizeCategories[s].examples, locale).split(",").slice(0, 2).join(",")}</span>
              </button>
            );
          })}
        </div>
      </div>

      {tab === "finder" ? (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-neutral-400 uppercase">{t("symptomsLabel")}</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {SYMPTOMS.map((sym) => {
                const active = symptoms.includes(sym.id);
                return (
                  <li key={sym.id}>
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleSymptom(sym.id)}
                      className={cn(
                        "flex h-full w-full items-start gap-3 rounded-2xl border p-4 text-left transition-colors",
                        active ? "border-accent bg-accent/10 text-white" : "border-line bg-ink text-neutral-300 hover:border-white/25",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border",
                          active ? "border-accent bg-accent text-white" : "border-neutral-600",
                        )}
                      >
                        {active && <Check className="size-3" />}
                      </span>
                      <span>
                        <span className="block text-sm font-semibold">{l(sym.label, locale)}</span>
                        <span className="mt-1 block text-xs leading-relaxed text-neutral-400">{l(sym.hint, locale)}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <aside className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-accent/35 bg-ink p-7">
              <div>
                <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-accent-text uppercase">
                  <Sparkles aria-hidden="true" className="size-4" />
                  {t("resultLabel")}
                </p>
                <ul className="mt-5 divide-y divide-line">
                  {recommendedItems.map((item) => {
                    const price = priceFor(item.price, size);
                    return (
                      <li key={item.id} className="flex items-center justify-between gap-4 py-3 text-sm">
                        <span className="text-neutral-200">{l(item.name, locale)}</span>
                        <span className="shrink-0 font-semibold text-white">
                          {item.price.type === "from" ? `${tc("from")} €${price}` : `€${price}`}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-5 flex items-end justify-between border-t border-line pt-5">
                  <div>
                    <span className="block text-xs font-semibold tracking-[0.2em] text-neutral-400 uppercase">{t("estimateLabel")}</span>
                    <span className="mt-1 flex items-center gap-1.5 text-xs text-neutral-400">
                      <Clock aria-hidden="true" className="size-3.5 text-accent-text" />
                      {t("durationPrefix")}: {duration}
                    </span>
                  </div>
                  <p className="font-display text-5xl leading-none text-white">
                    {hasFrom && <span className="mr-1 text-2xl text-neutral-400">{tc("from")}</span>}€{total}
                  </p>
                </div>
              </div>

              <div className="mt-7 space-y-3">
                <Link
                  href={{ pathname: "/contact", query: { size, items: recommendedIds.join(",") } }}
                  className={buttonClasses("primary", "lg", "w-full")}
                >
                  {t("bookRecommendation")}
                </Link>
                <div className="grid grid-cols-3 gap-2">
                  <a href={whatsappLink(shareText)} target="_blank" rel="noopener noreferrer" className={buttonClasses("outline", "sm", "px-2")}>
                    <WhatsappIcon size={15} />
                    {tc("whatsapp")}
                  </a>
                  <button type="button" onClick={handleViber} className={buttonClasses("outline", "sm", "px-2")}>
                    <ViberIcon size={15} />
                    {tc("viber")}
                  </button>
                  <a href={smsLink(shareText)} className={buttonClasses("outline", "sm", "px-2")}>
                    <MessageSquare aria-hidden="true" className="size-3.5" />
                    {tc("sms")}
                  </a>
                </div>
                {copiedNote && <p className="text-center text-xs text-emerald-300">{t("viberCopied")}</p>}
                <p className="text-center text-[11px] text-neutral-500">{t("disclaimer")}</p>
              </div>
            </div>
          </aside>
        </div>
      ) : (
        <ul className="mt-8 grid gap-5 lg:grid-cols-3">
          {PACKAGES.map((pkg) => {
            const pkgItems = pkg.itemIds.map((id) => itemMap.get(id)).filter((x): x is NonNullable<typeof x> => Boolean(x));
            const pkgTotal = pkgItems.reduce((sum, item) => sum + priceFor(item.price, size), 0);
            const pkgFrom = pkgItems.some((item) => item.price.type === "from");
            return (
              <li
                key={pkg.id}
                className={cn(
                  "flex flex-col justify-between rounded-3xl border bg-ink p-7",
                  pkg.badge ? "border-accent/50" : "border-line",
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-xs text-neutral-400">
                      <Clock aria-hidden="true" className="size-3.5 text-accent-text" />
                      {l(pkg.duration, locale)}
                    </span>
                    {pkg.badge && (
                      <span className="rounded-full bg-accent px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-white uppercase">
                        {l(pkg.badge, locale)}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 text-4xl">{l(pkg.title, locale)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">{l(pkg.subtitle, locale)}</p>
                  <ul className="mt-5 space-y-2 border-t border-line pt-5">
                    {pkgItems.map((item) => (
                      <li key={item.id} className="flex items-center gap-2 text-sm text-neutral-200">
                        <Check aria-hidden="true" className="size-4 shrink-0 text-accent-text" />
                        {l(item.name, locale)}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-7 border-t border-line pt-5">
                  <p className="font-display text-4xl text-white">
                    {pkgFrom && <span className="mr-1 text-xl text-neutral-400">{tc("from")}</span>}€{pkgTotal}
                  </p>
                  <Link
                    href={{ pathname: "/contact", query: { size, items: pkg.itemIds.join(",") } }}
                    className={buttonClasses(pkg.badge ? "primary" : "outline", "md", "mt-4 w-full")}
                  >
                    {t("choosePackage")}
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Section>
  );
}
