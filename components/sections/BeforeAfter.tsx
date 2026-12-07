"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { beforeAfter, type BeforeAfterId } from "@/data/before-after";
import { l } from "@/data/types";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { BeforeAfterSlider } from "./BeforeAfterSlider";

/** Više pre/posle parova koji se menjaju tabovima. */
export function BeforeAfterTabs({ only }: { only?: BeforeAfterId[] }) {
  const t = useTranslations("home.beforeAfter");
  const locale = useLocale() as Locale;
  const pairs = only ? beforeAfter.filter((p) => only.includes(p.id)) : beforeAfter;
  const [active, setActive] = useState(pairs[0]?.id);
  const current = pairs.find((p) => p.id === active) ?? pairs[0];
  if (!current) return null;

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    const next = pairs[(i + dir + pairs.length) % pairs.length];
    setActive(next.id);
    document.getElementById(`ba-tab-${next.id}`)?.focus();
  };

  return (
    <div>
      {pairs.length > 1 && (
        <div role="tablist" aria-label={t("tabs")} className="mb-6 flex flex-wrap gap-2">
          {pairs.map((p, i) => {
            const selected = p.id === current.id;
            return (
              <button
                key={p.id}
                id={`ba-tab-${p.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls="ba-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(p.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={cn(
                  "h-11 rounded-full border px-6 text-xs font-semibold tracking-[0.2em] uppercase transition-colors",
                  selected ? "border-accent bg-accent text-white" : "border-line text-neutral-400 hover:border-white/30 hover:text-white",
                )}
              >
                {l(p.label, locale)}
              </button>
            );
          })}
        </div>
      )}
      <div id="ba-panel" role={pairs.length > 1 ? "tabpanel" : undefined} aria-labelledby={pairs.length > 1 ? `ba-tab-${current.id}` : undefined}>
        <BeforeAfterSlider key={current.id} before={current.before} after={current.after} alt={l(current.alt, locale)} />
      </div>
    </div>
  );
}
