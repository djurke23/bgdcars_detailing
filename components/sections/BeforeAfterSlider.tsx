"use client";

import { MoveHorizontal } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

type Props = { before: string; after: string; alt: string; priority?: boolean };

/** Pre/posle klizač — radi mišem, prstom (touch) i tastaturom (strelice, Home/End). */
export function BeforeAfterSlider({ before, after, alt, priority = false }: Props) {
  const t = useTranslations("home.beforeAfter");
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const [pos, setPos] = useState(50);

  const update = useCallback((clientX: number) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  }, []);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    update(e.clientX);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) update(e.clientX);
  };
  const stop = () => {
    dragging.current = false;
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 5;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") setPos((p) => Math.max(0, p - step));
    else if (e.key === "ArrowRight" || e.key === "ArrowUp") setPos((p) => Math.min(100, p + step));
    else if (e.key === "Home") setPos(0);
    else if (e.key === "End") setPos(100);
    else return;
    e.preventDefault();
  };

  return (
    <div
      ref={ref}
      className="relative aspect-[16/10] cursor-ew-resize touch-pan-y overflow-hidden rounded-3xl border border-line bg-ink-3 select-none"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={stop}
      onPointerCancel={stop}
    >
      <Image src={after} alt={`${alt} — ${t("after")}`} fill priority={priority} sizes="(min-width: 1280px) 1200px, 100vw" className="pointer-events-none object-cover" draggable={false} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before} alt={`${alt} — ${t("before")}`} fill priority={priority} sizes="(min-width: 1280px) 1200px, 100vw" className="pointer-events-none object-cover" draggable={false} />
      </div>

      <span className="absolute top-4 left-4 rounded-full bg-ink/75 px-3 py-1.5 text-[0.7rem] font-semibold tracking-[0.2em] text-white uppercase backdrop-blur">
        {t("before")}
      </span>
      <span className="absolute top-4 right-4 rounded-full bg-accent px-3 py-1.5 text-[0.7rem] font-semibold tracking-[0.2em] text-white uppercase">
        {t("after")}
      </span>

      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_20px_rgba(255,255,255,0.6)]" style={{ left: `${pos}%` }} />
      <div
        role="slider"
        tabIndex={0}
        aria-label={t("handle")}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        aria-valuetext={`${Math.round(pos)}%`}
        onKeyDown={onKeyDown}
        className="absolute top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-ink/80 text-white shadow-xl backdrop-blur"
        style={{ left: `${pos}%` }}
      >
        <MoveHorizontal aria-hidden="true" className="size-5" />
      </div>
    </div>
  );
}
