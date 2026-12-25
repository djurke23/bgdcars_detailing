"use client";

import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

export type ReelCard = {
  id: string;
  title: string;
  poster: string;
  video?: string | null;
  url: string;
  platform: "instagram" | "tiktok";
};

/** Video se preuzima i pušta tek kada je kartica većim delom vidljiva, a pauzira kada izađe iz ekrana. */
function ReelVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.src) video.src = src;
          video.muted = true;
          // Pregledač može da odbije autoplay (npr. štednja baterije) — tada ostaje poster
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [src]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      data-playing={playing}
      className="peer absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-500 data-[playing=true]:opacity-100"
    />
  );
}

export function ReelsCarousel({ items }: { items: ReelCard[] }) {
  const t = useTranslations("common");
  const list = useRef<HTMLUListElement>(null);
  const scroll = (dir: 1 | -1) => list.current?.scrollBy({ left: dir * list.current.clientWidth * 0.8, behavior: "smooth" });
  const arrowCls = "grid size-11 place-items-center rounded-full border border-line text-white transition-colors hover:border-white/30";

  return (
    <div className="mt-6">
      <ul ref={list} className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 sm:mx-0 sm:scroll-px-0 sm:px-0">
        {items.map((reel) => (
          <li key={reel.id} className="w-[62%] shrink-0 snap-start sm:w-[calc((100%-1.5rem)/3)] lg:w-[calc((100%-2.25rem)/4)]">
            <a
              href={reel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block aspect-[9/14] overflow-hidden rounded-2xl border border-line bg-ink-3"
            >
              <Image src={reel.poster} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 62vw" className="object-cover" />
              {reel.video && <ReelVideo src={reel.video} />}
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <span aria-hidden="true" className="absolute top-3 right-3 rounded-full border border-white/20 bg-black/50 px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.15em] text-white uppercase backdrop-blur">
                {reel.platform === "tiktok" ? "TikTok" : "Reel"}
              </span>
              <span
                aria-hidden="true"
                className="absolute top-1/2 left-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/50 text-white backdrop-blur transition-opacity peer-data-[playing=true]:opacity-0"
              >
                <Play className="ml-0.5 size-5 fill-current" />
              </span>
              <span className="absolute inset-x-0 bottom-0 p-4 text-sm font-medium text-white">
                {reel.title}
                <span className="sr-only"> {t("newTab")}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-5 hidden justify-end gap-2 sm:flex">
        <button type="button" onClick={() => scroll(-1)} aria-label={t("previous")} className={arrowCls}>
          <ChevronLeft aria-hidden="true" className="size-5" />
        </button>
        <button type="button" onClick={() => scroll(1)} aria-label={t("next")} className={arrowCls}>
          <ChevronRight aria-hidden="true" className="size-5" />
        </button>
      </div>
    </div>
  );
}
