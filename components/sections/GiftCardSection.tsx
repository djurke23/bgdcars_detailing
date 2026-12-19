"use client";

import { Gift, Sparkles } from "lucide-react";
import { useLocale } from "next-intl";
import { useState } from "react";
import { buttonClasses } from "@/components/ui/button-styles";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsappIcon } from "@/components/ui/SocialIcons";
import { site, whatsappLink } from "@/data/site";
import { l, type Localized } from "@/data/types";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

type GiftOption = {
  id: string;
  label: Localized;
  valueLabel: string;
  note: Localized;
};

const giftOptions: GiftOption[] = [
  {
    id: "50",
    label: { sr: "Vaučer €50", en: "€50 Voucher" },
    valueLabel: "€50",
    note: { sr: "Idealno za osveženje enterijera ili poliranje farova.", en: "Ideal for interior refresh or headlight restoration." },
  },
  {
    id: "100",
    label: { sr: "Vaučer €100", en: "€100 Voucher" },
    valueLabel: "€100",
    note: { sr: "Pokriva dubinsko pranje ili jednoslojno poliranje (deo iznosa).", en: "Covers deep interior cleaning or contributes toward polishing." },
  },
  {
    id: "150",
    label: { sr: "Vaučer €150", en: "€150 Voucher" },
    valueLabel: "€150",
    note: { sr: "Popularan poklon za kompletno osveženje automobila.", en: "Popular gift for a complete vehicle refresh." },
  },
  {
    id: "200",
    label: { sr: "Vaučer €200+", en: "€200+ Voucher" },
    valueLabel: "€200+",
    note: { sr: "Korekcija laka, keramička zaštita ili iznos po tvojoj želji.", en: "Paint correction, ceramic coating, or a custom amount." },
  },
];

export function GiftCardSection() {
  const locale = useLocale() as Locale;
  const [selectedId, setSelectedId] = useState<string>("100");
  const active = giftOptions.find((o) => o.id === selectedId) ?? giftOptions[1];

  const orderMsg =
    locale === "sr"
      ? `Zdravo, želim da poručim poklon vaučer za detailing (${active.valueLabel}). Kako mogu da ga preuzmem?`
      : `Hi, I'd like to order a detailing gift voucher (${active.valueLabel}). How can I pick it up or receive it?`;

  return (
    <Section tone="raised" aria-labelledby="gift-card-title">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <SectionHeading
            id="gift-card-title"
            eyebrow={locale === "sr" ? "Poklon vaučeri" : "Gift vouchers"}
            title={locale === "sr" ? "Pokloni detailing" : "Gift a detail"}
            subtitle={
              locale === "sr"
                ? "Savršen poklon za rođendan, praznike ili godišnjicu — vaučer važi 6 meseci i dostupan je u štampanoj ili digitalnoj formi."
                : "A great gift for birthdays, holidays, or anniversaries — valid for 6 months and available in printed or digital format."
            }
          />

          <div role="radiogroup" aria-label={locale === "sr" ? "Izaberi vrednost vaučera" : "Choose voucher value"} className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {giftOptions.map((opt) => {
              const isSelected = opt.id === selectedId;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelectedId(opt.id)}
                  className={cn(
                    "rounded-2xl border px-4 py-4 text-center transition-all",
                    isSelected
                      ? "border-accent bg-accent/15 text-white shadow-[0_8px_24px_-10px_rgba(225,6,0,0.7)]"
                      : "border-line bg-ink text-neutral-300 hover:border-white/25 hover:text-white",
                  )}
                >
                  <span className="font-display block text-3xl leading-none">{opt.valueLabel}</span>
                </button>
              );
            })}
          </div>

          <p className="mt-4 text-sm text-neutral-400">{l(active.note, locale)}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={whatsappLink(orderMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses("primary", "lg", "bg-[#1fa855] shadow-[0_10px_40px_-10px_rgba(37,211,102,0.5)] hover:bg-[#25D366]")}
            >
              <WhatsappIcon size={18} />
              {locale === "sr" ? `Poruči vaučer (${active.valueLabel})` : `Order voucher (${active.valueLabel})`}
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-ink via-ink-2 to-[#1f0606] p-7 shadow-2xl sm:p-8">
            <div aria-hidden="true" className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-accent/20 blur-3xl" />
            <div className="relative flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[0.7rem] font-semibold tracking-[0.25em] text-neutral-200 uppercase">
                <Gift aria-hidden="true" className="size-3.5 text-accent-text" />
                {locale === "sr" ? "Poklon vaučer" : "Gift voucher"}
              </span>
              <Sparkles aria-hidden="true" className="size-5 text-accent-text" />
            </div>

            <div className="relative mt-10">
              <p className="font-display text-3xl tracking-wide text-white">{site.name}</p>
              <p className="mt-1 text-xs tracking-[0.2em] text-neutral-400 uppercase">
                {locale === "sr" ? "Beograd · Važi 6 meseci" : "Belgrade · Valid for 6 months"}
              </p>
            </div>

            <div className="relative mt-10 flex items-end justify-between border-t border-white/10 pt-5">
              <span className="text-xs tracking-[0.2em] text-neutral-400 uppercase">
                {locale === "sr" ? "Vrednost" : "Value"}
              </span>
              <span className="font-display text-5xl leading-none text-white">{active.valueLabel}</span>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
