"use client";

import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, Calculator, Check, Info, MessageCircle, RotateCcw } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { buttonClasses } from "@/components/ui/button-styles";
import { allPriceItems, priceFor, priceGroups, sizeCategories, type Price } from "@/data/pricing";
import { whatsappLink } from "@/data/site";
import { l, VEHICLE_SIZES, type VehicleSize } from "@/data/types";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

function SizeToggle({ size, onChange, label }: { size: VehicleSize; onChange: (s: VehicleSize) => void; label: string }) {
  const locale = useLocale() as Locale;
  const onKeyDown = (e: React.KeyboardEvent) => {
    const dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const i = VEHICLE_SIZES.indexOf(size);
    onChange(VEHICLE_SIZES[(i + dir + VEHICLE_SIZES.length) % VEHICLE_SIZES.length]);
  };
  return (
    <div role="radiogroup" aria-label={label} onKeyDown={onKeyDown} className="grid grid-cols-3 rounded-full border border-line bg-ink-2 p-1">
      {VEHICLE_SIZES.map((s) => {
        const active = s === size;
        return (
          <button
            key={s}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(s)}
            className={cn(
              "relative isolate h-12 rounded-full px-3 text-xs font-semibold tracking-[0.15em] uppercase transition-colors duration-300 sm:px-6 sm:text-sm",
              active ? "text-white" : "text-neutral-400 hover:text-white",
            )}
          >
            {active && (
              <m.span
                layoutId="size-pill"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                aria-hidden="true"
                className="absolute inset-0 -z-10 rounded-full bg-accent shadow-[0_8px_30px_-8px_rgba(225,6,0,0.8)]"
              />
            )}
            <span className="sm:hidden">{l(sizeCategories[s].short, locale)}</span>
            <span className="hidden sm:inline">{l(sizeCategories[s].label, locale)}</span>
          </button>
        );
      })}
    </div>
  );
}

function PriceValue({ price, size, fromLabel }: { price: Price; size: VehicleSize; fromLabel: string }) {
  const value = priceFor(price, size);
  return (
    <span className="relative inline-flex items-baseline gap-1.5 whitespace-nowrap">
      {price.type === "from" && <span className="text-xs text-neutral-400 uppercase">{fromLabel}</span>}
      <AnimatePresence mode="popLayout" initial={false}>
        <m.span
          key={value}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.25 }}
          className="font-display text-3xl text-white"
        >
          €{value}
        </m.span>
      </AnimatePresence>
    </span>
  );
}

export function PricingExperience() {
  const t = useTranslations("pricing");
  const tc = useTranslations("common");
  const locale = useLocale() as Locale;
  const [size, setSize] = useState<VehicleSize>("medium");
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (itemId: string) => {
    const entry = allPriceItems.find((i) => i.id === itemId);
    if (!entry) return;
    setSelected((prev) => {
      if (prev.includes(itemId)) return prev.filter((id) => id !== itemId);
      const siblings = entry.group.exclusive ? entry.group.items.map((i) => i.id) : [];
      return [...prev.filter((id) => !siblings.includes(id)), itemId];
    });
  };

  const { total, hasFrom, selectedLabels } = useMemo(() => {
    const items = allPriceItems.filter((i) => selected.includes(i.id));
    return {
      total: items.reduce((sum, i) => sum + priceFor(i.price, size), 0),
      hasFrom: items.some((i) => i.price.type === "from"),
      selectedLabels: items.map((i) => l(i.name, locale)),
    };
  }, [selected, size, locale]);

  const whatsappQuoteText = useMemo(() => {
    if (selectedLabels.length === 0) return "";
    const sizeText = l(sizeCategories[size].label, locale);
    const totalText = `${hasFrom ? `${t("fromPrefix")} ` : ""}€${total}`;
    if (locale === "sr") {
      return `Zdravo, zanima me ponuda za detailing.\nVozilo: ${sizeText}\nUsluge: ${selectedLabels.join(", ")}\nOkvirna cena: ${totalText}`;
    }
    return `Hi, I'd like a detailing quote.\nVehicle: ${sizeText}\nServices: ${selectedLabels.join(", ")}\nEstimated total: ${totalText}`;
  }, [selectedLabels, size, locale, hasFrom, t, total]);

  return (
    <>
      {/* Prekidač veličine + objašnjenje kategorija */}
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-neutral-400 uppercase">
            {t("sizeLabel")}
          </p>
          <SizeToggle size={size} onChange={setSize} label={t("sizeLabel")} />
        </div>
        <div className="rounded-3xl border border-line bg-ink-2 p-6 lg:col-span-7">
          <h2 className="font-sans text-xs font-semibold tracking-[0.25em] text-neutral-400 uppercase">{t("categoriesTitle")}</h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-3">
            {VEHICLE_SIZES.map((s) => (
              <div key={s} className={cn("rounded-2xl border p-4 transition-colors", s === size ? "border-accent/60 bg-accent/5" : "border-line")}>
                <dt className="font-display text-2xl text-white">{l(sizeCategories[s].label, locale)}</dt>
                <dd className="mt-1 text-sm leading-snug text-neutral-400">{l(sizeCategories[s].examples, locale)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Tabele cena */}
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {priceGroups.map((g) => (
          <section key={g.id} aria-labelledby={`pg-${g.id}`} className="shine rounded-3xl border border-line bg-ink-2 p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <h2 id={`pg-${g.id}`} className="text-4xl">
                {l(g.title, locale)}
              </h2>
              <Link
                href={{ pathname: "/services/[slug]", params: { slug: g.serviceSlug } }}
                className="relative z-[3] shrink-0 text-xs font-semibold tracking-wider text-neutral-400 uppercase underline-offset-4 hover:text-white hover:underline"
              >
                {tc("details")}
              </Link>
            </div>
            <table className="mt-6 w-full">
              <caption className="sr-only">
                {l(g.title, locale)} — {l(sizeCategories[size].label, locale)}
              </caption>
              <thead className="sr-only">
                <tr>
                  <th scope="col">{t("item")}</th>
                  <th scope="col">{t("price")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {g.items.map((item) => (
                  <tr key={item.id}>
                    <th scope="row" className="py-4 pr-4 text-left font-normal text-neutral-200">
                      {l(item.name, locale)}
                      {item.note && <span className="block text-xs text-neutral-400">{l(item.note, locale)}</span>}
                    </th>
                    <td className="py-4 text-right">
                      <PriceValue price={item.price} size={size} fromLabel={t("fromPrefix")} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ))}
      </div>
      <p className="mt-6 flex items-start gap-3 text-sm text-neutral-400">
        <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-text" />
        {t("note")}
      </p>

      {/* Kalkulator */}
      <section id="kalkulator" aria-labelledby="calc-title" className="mt-24 rounded-[2rem] border border-line bg-gradient-to-b from-ink-2 to-ink p-6 sm:p-10">
        <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-accent-text uppercase">
          <Calculator aria-hidden="true" className="size-4" />
          {t("calcEyebrow")}
        </p>
        <h2 id="calc-title" className="mt-4 text-5xl sm:text-6xl">
          {t("calcTitle")}
        </h2>
        <p className="mt-4 max-w-2xl text-neutral-400">{t("calcSubtitle")}</p>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <div>
              <h3 className="mb-4 font-sans text-sm font-semibold tracking-[0.2em] text-white uppercase">{t("stepSize")}</h3>
              <SizeToggle size={size} onChange={setSize} label={t("stepSize")} />
            </div>
            <div>
              <h3 className="mb-4 font-sans text-sm font-semibold tracking-[0.2em] text-white uppercase">{t("stepServices")}</h3>
              <div className="space-y-6">
                {priceGroups.map((g) => (
                  <fieldset key={g.id}>
                    <legend className="mb-3 text-sm text-neutral-300">
                      {l(g.title, locale)}
                      {g.exclusive && <span className="ml-2 text-xs text-neutral-400">({t("pickOne")})</span>}
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {g.items.map((item) => {
                        const checked = selected.includes(item.id);
                        return (
                          <label
                            key={item.id}
                            className={cn(
                              "flex cursor-pointer items-center gap-2.5 rounded-full border px-4 py-2.5 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent-text",
                              checked ? "border-accent bg-accent/10 text-white" : "border-line text-neutral-300 hover:border-white/30",
                            )}
                          >
                            <input type="checkbox" className="sr-only" checked={checked} onChange={() => toggle(item.id)} />
                            <span
                              aria-hidden="true"
                              className={cn("grid size-5 place-items-center rounded-full border transition-colors", checked ? "border-accent bg-accent" : "border-neutral-600")}
                            >
                              {checked && <Check className="size-3 text-white" />}
                            </span>
                            {l(item.name, locale)}
                            <span className="text-neutral-400">
                              {item.price.type === "from" ? `${t("fromPrefix")} ` : ""}€{priceFor(item.price, size)}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-3xl border border-accent/30 bg-ink p-6 sm:p-8" aria-live="polite">
              <p className="text-xs font-semibold tracking-[0.25em] text-neutral-400 uppercase">{t("total")}</p>
              <p className="mt-2 flex items-baseline gap-2">
                {hasFrom && <span className="text-sm text-neutral-400 uppercase">{t("fromPrefix")}</span>}
                <span className="font-display text-7xl leading-none text-white">€{total}</span>
              </p>
              <p className="mt-2 text-sm text-neutral-400">
                {selected.length > 0 ? `${t("selectedCount", { count: selected.length })} · ${l(sizeCategories[size].label, locale)}` : t("empty")}
              </p>
              <p className="mt-6 border-t border-line pt-6 text-xs leading-relaxed text-neutral-400">{t("disclaimer")}</p>
              <Link
                href={{ pathname: "/contact", query: selected.length ? { size, items: selected.join(",") } : { size } }}
                aria-disabled={selected.length === 0}
                className={buttonClasses("primary", "lg", cn("mt-6 w-full", selected.length === 0 && "pointer-events-none opacity-50"))}
                tabIndex={selected.length === 0 ? -1 : undefined}
              >
                {t("bookCombo")}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              {selected.length > 0 && (
                <a
                  href={whatsappLink(whatsappQuoteText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses("ghost", "lg", "mt-3 w-full")}
                >
                  <MessageCircle aria-hidden="true" className="size-4" />
                  {locale === "sr" ? "Pošalji na WhatsApp" : "Send on WhatsApp"}
                </a>
              )}
              {selected.length > 0 && (
                <button type="button" onClick={() => setSelected([])} className="mt-4 flex w-full items-center justify-center gap-2 text-sm text-neutral-400 hover:text-white">
                  <RotateCcw aria-hidden="true" className="size-3.5" />
                  {t("clear")}
                </button>
              )}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
