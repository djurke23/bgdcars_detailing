"use client";

import { AnimatePresence, m, useScroll, useSpring } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { buttonClasses } from "@/components/ui/button-styles";
import { mainNav } from "@/data/navigation";
import { site } from "@/data/site";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

export function Header() {
  const t = useTranslations();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll();
  const progressX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
  const close = () => setOpen(false);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled || open ? "border-b border-white/5 bg-ink/85 backdrop-blur-xl" : "border-b border-transparent bg-transparent",
        )}
      >
        <m.div
          aria-hidden="true"
          style={{ scaleX: progressX }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-accent shadow-[0_0_10px_rgba(225,6,0,0.8)]"
        />
        <div className="mx-auto flex h-18 max-w-[90rem] items-center justify-between gap-4 px-5 sm:px-8">
          <Link href="/" onClick={close} className="relative z-10 shrink-0">
            <Logo />
            <span className="sr-only"> — {t("nav.home")}</span>
          </Link>

          <nav aria-label={t("common.mainNav")} className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "relative whitespace-nowrap px-2.5 py-2 text-[0.8rem] font-medium tracking-wider uppercase transition-colors 2xl:px-3",
                      isActive(item.href) ? "text-white" : "text-neutral-400 hover:text-white",
                    )}
                  >
                    {t(`nav.${item.key}`)}
                    {isActive(item.href) && (
                      <m.span
                        layoutId="nav-underline"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        aria-hidden="true"
                        className="absolute inset-x-3 -bottom-0.5 h-px bg-accent shadow-[0_0_8px_rgba(225,6,0,0.8)]"
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <SocialLinks className="hidden 2xl:flex" size={16} />
            <LanguageSwitcher className="hidden sm:flex" />
            <Link href="/contact" className={buttonClasses("primary", "sm", "hidden whitespace-nowrap sm:inline-flex")}>
              {t("common.book")}
            </Link>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t("common.closeMenu") : t("common.openMenu")}
              className="relative z-10 grid size-11 place-items-center rounded-full border border-white/10 text-white xl:hidden"
            >
              {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t("common.mainNav")}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink/98 px-6 pt-22 pb-8 backdrop-blur-xl xl:hidden"
          >
            <div aria-hidden="true" className="pointer-events-none absolute -top-32 -right-32 size-96 rounded-full bg-accent/20 blur-[100px]" />
            <nav aria-label={t("common.mainNav")}>
              <ul className="space-y-1">
                {mainNav.map((item, i) => (
                  <m.li
                    key={item.key}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i + 0.05, duration: 0.35 }}
                  >
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "font-display block py-1 text-[2.6rem] leading-tight tracking-wide uppercase transition-colors sm:text-5xl",
                        isActive(item.href) ? "text-accent-text" : "text-white hover:text-accent-text",
                      )}
                    >
                      {t(`nav.${item.key}`)}
                    </Link>
                  </m.li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto space-y-5 pt-8">
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/contact" onClick={close} className={buttonClasses("primary", "lg", "w-full sm:w-auto")}>
                  {t("common.book")}
                </Link>
                <a href={site.phoneHref} className={buttonClasses("outline", "lg", "w-full sm:w-auto")}>
                  <Phone aria-hidden="true" className="size-4" />
                  {site.phone}
                </a>
              </div>
              <div className="flex items-center justify-between gap-4">
                <SocialLinks size={20} itemClassName="size-11" />
                <LanguageSwitcher onNavigate={close} />
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
