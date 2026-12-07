import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["sr", "en"],
  defaultLocale: "sr",
  localePrefix: "always",
  // Većina posetilaca je iz Srbije (često sa telefonom na engleskom) — uvek počinjemo na srpskom.
  localeDetection: false,
  pathnames: {
    "/": "/",
    "/about": { sr: "/o-nama", en: "/about" },
    "/services": { sr: "/usluge", en: "/services" },
    "/services/[slug]": { sr: "/usluge/[slug]", en: "/services/[slug]" },
    "/pricing": { sr: "/cenovnik", en: "/pricing" },
    "/gallery": { sr: "/galerija", en: "/gallery" },
    "/club": { sr: "/auto-klub", en: "/car-club" },
    "/blog": "/blog",
    "/blog/[slug]": "/blog/[slug]",
    "/contact": { sr: "/kontakt", en: "/contact" },
  },
});

export type Locale = (typeof routing.locales)[number];
export type AppPathname = keyof typeof routing.pathnames;
