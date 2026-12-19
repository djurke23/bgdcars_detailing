"use client";

import { AnimatePresence, m } from "framer-motion";
import { ArrowUp, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { WhatsappIcon } from "@/components/ui/SocialIcons";
import { site, whatsappLink } from "@/data/site";

/** Plutajuća dugmad za poziv, WhatsApp i povratak na vrh. */
export function FloatingActions() {
  const t = useTranslations("common");
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex flex-col gap-3">
      <AnimatePresence>
        {showTop && (
          <m.button
            key="back-to-top"
            type="button"
            initial={{ opacity: 0, scale: 0.8, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 12 }}
            transition={{ duration: 0.22, ease: [0.2, 0.7, 0.2, 1] }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label={t("backToTop")}
            className="grid size-12 place-items-center self-end rounded-full border border-white/15 bg-ink-2/90 text-white shadow-lg backdrop-blur transition-colors hover:border-white/35 hover:bg-ink-3 active:scale-95"
          >
            <ArrowUp aria-hidden="true" className="size-5" />
          </m.button>
        )}
      </AnimatePresence>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${t("whatsapp")} ${t("newTab")}`}
        className="relative grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-5px_rgba(37,211,102,0.6)] transition-transform active:scale-95 md:hidden"
      >
        <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/35 [animation-duration:2.8s]" />
        <WhatsappIcon size={26} />
      </a>
      <a
        href={site.phoneHref}
        aria-label={`${t("callUs")}: ${site.phone}`}
        className="grid size-14 place-items-center rounded-full bg-accent text-white shadow-[0_10px_30px_-5px_rgba(225,6,0,0.7)] transition-transform active:scale-95 md:hidden"
      >
        <Phone aria-hidden="true" className="size-6" />
      </a>
    </div>
  );
}
