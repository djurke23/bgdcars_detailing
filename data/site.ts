import type { Localized } from "./types";

export const site = {
  name: "BGDCARS Detailing",
  legalName: "BGD Cars Detailing",
  phone: "067/76-71-862",
  phoneHref: "tel:+381677671862",
  whatsapp: "381677671862",
  email: "bgdcars1@gmail.com",
  address: {
    street: "Branka Radičevića 13",
    city: "Beograd",
    cityEn: "Belgrade",
    country: "RS",
    postalCode: "11250",
  },
  geo: { lat: 44.7263769, lng: 20.3858148 },
  mapsUrl: "https://maps.app.goo.gl/ESJ5n1ZQwJmyLwEj9",
  mapsEmbedUrl: "https://www.google.com/maps?q=44.7263769,20.3858148&output=embed",
  googleReviewsUrl: "https://share.google/e7vahaP1F4Icad9lm",
  hours: {
    label: { sr: "Pon–Ned 07:00–19:00", en: "Mon–Sun 07:00–19:00" } satisfies Localized,
    opens: "07:00",
    closes: "19:00",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  },
  /** Google ocena za JSON-LD (rich snippet). */
  rating: { value: 5.0, count: 18 as number | null },
  social: {
    instagram: "https://www.instagram.com/bgdcarsdetailing/",
    instagramDm: "https://ig.me/m/bgdcarsdetailing",
    tiktok: "https://www.tiktok.com/@bgdcarsdetailing",
    youtube: "https://www.youtube.com/@bgdcars",
    instagramHandle: "@bgdcarsdetailing",
  },
  ads: {
    handle: "@bgdcarsads",
    url: "https://www.instagram.com/bgdcarsads/",
  },
  credits: {
    label: "Djurke23",
    url: "https://portfolio-v2-lime-nine.vercel.app",
  },
  hero: {
    image: "/images/hero/hero.jpg",
    // Postavite putanju (npr. "/images/hero/hero.mp4") da bi se umesto slike prikazao video.
    video: null as string | null,
  },
  ogImage: "/images/og/og-default.jpg",
} as const;

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function smsLink(text?: string) {
  const base = `sms:+${site.whatsapp}`;
  return text ? `${base}?body=${encodeURIComponent(text)}` : base;
}

export function viberLink() {
  return `viber://chat?number=%2B${site.whatsapp}`;
}

/** Brojke na početnoj strani (animirani brojači). */
export const stats: { value: number; suffix: string; label: Localized }[] = [
  { value: 500, suffix: "+", label: { sr: "Zadovoljnih klijenata", en: "Happy clients" } },
  // TODO: upisati tačan broj godina iskustva
  { value: 5, suffix: "+", label: { sr: "Godina iskustva", en: "Years of experience" } },
  { value: 2, suffix: "", label: { sr: "Stručnjaka", en: "Specialists" } },
  { value: 100, suffix: "%", label: { sr: "Garancija kvaliteta", en: "Quality guarantee" } },
];
