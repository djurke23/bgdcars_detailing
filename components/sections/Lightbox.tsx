"use client";

import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight, Clock, Sparkles, X } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { buttonClasses } from "@/components/ui/button-styles";
import { WhatsappIcon } from "@/components/ui/SocialIcons";
import { whatsappLink } from "@/data/site";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

export type LightboxImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  duration?: string;
  packageLabel?: string;
};

type Props = {
  images: LightboxImage[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
};

/** Lightbox sa strelicama, tastaturom (←/→/Esc) i swipe-om na telefonu. */
export function Lightbox({ images, index, onClose, onIndex }: Props) {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const open = index !== null && images[index] !== undefined;
  const count = images.length;

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onIndex((index + 1) % count);
      else if (e.key === "ArrowLeft") onIndex((index - 1 + count) % count);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, count, onClose, onIndex]);

  const go = (dir: 1 | -1) => index !== null && onIndex((index + dir + count) % count);
  const img = index !== null ? images[index] : undefined;
  const navBtn =
    "absolute top-1/2 z-10 hidden size-14 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-ink/60 text-white backdrop-blur transition-colors hover:border-accent hover:bg-accent sm:grid";

  return (
    <AnimatePresence>
      {img && (
        <m.div
          role="dialog"
          aria-modal="true"
          aria-label={t("gallery.dialog")}
          className="fixed inset-0 z-[60] flex flex-col bg-black/95 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          }}
        >
          <div className="flex items-center justify-between px-5 py-4 text-sm text-neutral-300">
            <span aria-live="polite">{t("gallery.counter", { current: (index ?? 0) + 1, total: count })}</span>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={t("common.close")}
              className="grid size-12 place-items-center rounded-full border border-white/15 text-white transition-colors hover:bg-white/10"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>

          <div className="relative flex-1" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <m.div
              key={img.src}
              className="absolute inset-4 sm:inset-x-24"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
            >
              <Image src={img.src} alt={img.alt} fill sizes="100vw" className="object-contain" />
            </m.div>
            <button type="button" onClick={() => go(-1)} aria-label={t("common.previous")} className={`${navBtn} left-5`}>
              <ChevronLeft aria-hidden="true" className="size-6" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label={t("common.next")} className={`${navBtn} right-5`}>
              <ChevronRight aria-hidden="true" className="size-6" />
            </button>
          </div>

          <div className="flex flex-col items-center gap-3 px-5 py-5 text-center">
            <p className="text-sm text-neutral-200">{img.alt}</p>
            {(img.packageLabel || img.duration) && (
              <div className="flex flex-wrap items-center justify-center gap-2">
                {img.packageLabel && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-neutral-200">
                    <Sparkles aria-hidden="true" className="size-3.5 text-accent-text" />
                    {img.packageLabel}
                  </span>
                )}
                {img.duration && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-neutral-200">
                    <Clock aria-hidden="true" className="size-3.5 text-accent-text" />
                    {img.duration}
                  </span>
                )}
              </div>
            )}
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <a
                href={whatsappLink(
                  locale === "sr"
                    ? `Zdravo, zanima me sličan tretman kao na slici: ${img.packageLabel ? `${img.packageLabel} — ` : ""}${img.alt}`
                    : `Hi, I'm interested in a similar treatment: ${img.packageLabel ? `${img.packageLabel} — ` : ""}${img.alt}`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses("primary", "sm", "bg-[#1fa855] hover:bg-[#25D366]")}
              >
                <WhatsappIcon size={15} />
                {locale === "sr" ? "Zakaži sličan tretman" : "Book similar treatment"}
              </a>
              <Link href="/contact" onClick={onClose} className={buttonClasses("outline", "sm")}>
                {locale === "sr" ? "Forma za zakazivanje" : "Booking form"}
              </Link>
            </div>
          </div>
          <div className="flex justify-center gap-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:hidden">
            <button type="button" onClick={() => go(-1)} aria-label={t("common.previous")} className="grid size-12 place-items-center rounded-full border border-white/15 text-white">
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label={t("common.next")} className="grid size-12 place-items-center rounded-full border border-white/15 text-white">
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
