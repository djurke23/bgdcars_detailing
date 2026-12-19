"use client";

import { Expand } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useCallback, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { Lightbox, type LightboxImage } from "./Lightbox";

export type GalleryGridItem = LightboxImage & { category: string };

type Props = {
  items: GalleryGridItem[];
  categories: { id: string; label: string }[];
};

/** Masonry galerija sa filterima i lightbox-om. */
export function GalleryGrid({ items, categories }: Props) {
  const t = useTranslations("gallery");
  const [filter, setFilter] = useState<string>("all");
  const [index, setIndex] = useState<number | null>(null);

  const visible = useMemo(() => (filter === "all" ? items : items.filter((i) => i.category === filter)), [items, filter]);
  const close = useCallback(() => setIndex(null), []);

  const filters = [{ id: "all", label: t("all") }, ...categories];

  return (
    <>
      <div role="group" aria-label={t("filterLabel")} className="no-scrollbar -mx-5 mb-10 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
        {filters.map((f) => {
          const active = f.id === filter;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.id)}
              className={cn(
                "h-11 shrink-0 rounded-full border px-6 text-xs font-semibold tracking-[0.2em] uppercase transition-colors",
                active ? "border-accent bg-accent text-white" : "border-line text-neutral-400 hover:border-white/30 hover:text-white",
              )}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <ul key={filter} className="animate-page-in columns-1 gap-4 sm:columns-2 lg:columns-3">
        {visible.map((img, i) => (
          <li key={img.src} className="mb-4 break-inside-avoid">
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={t("open", { alt: img.alt })}
              className="group shine relative block w-full overflow-hidden rounded-2xl border border-line bg-ink-3"
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                priority={i < 2}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <span aria-hidden="true" className="absolute inset-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-left">
                  <span className="block text-sm font-medium text-white">{img.alt}</span>
                  {(img.packageLabel || img.duration) && (
                    <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-neutral-300">
                      {img.packageLabel && <span>{img.packageLabel}</span>}
                      {img.packageLabel && img.duration && <span aria-hidden="true">·</span>}
                      {img.duration && <span>{img.duration}</span>}
                    </span>
                  )}
                </span>
                <Expand className="size-5 shrink-0 text-white" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Lightbox images={visible} index={index} onClose={close} onIndex={setIndex} />
    </>
  );
}
