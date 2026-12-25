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

export type ReelItem = {
  id: string;
  title: Localized;
  poster: string;
  /** Opciono: lokalna putanja do kratkog vertikalnog videa (npr. "/videos/reel-1.mp4"). */
  video?: string | null;
  url: string;
  platform: "instagram" | "tiktok";
};

/**
 * Kratki Reels / TikTok klipovi za sekciju na početnoj strani.
 * Kad pripremite .mp4 snimke u /public/videos/, samo dodajte polje `video: "/videos/naziv.mp4"`.
 */
export const reels: ReelItem[] = [
  {
    id: "bmw-m5-f90",
    title: { sr: "BMW M5 F90 — kompletan detailing i ogledalski sjaj", en: "BMW M5 F90 — full detailing & mirror gloss" },
    poster: "/videos/bmw-m5-f90.jpg",
    video: "/videos/bmw-m5-f90.mp4",
    url: site.social.instagram,
    platform: "instagram",
  },
  {
    id: "bmw-ceramic-studio",
    title: { sr: "BMW — keramička zaštita u studiju", en: "BMW — ceramic coating in the studio" },
    poster: "/videos/bmw-ceramic-studio.jpg",
    video: "/videos/bmw-ceramic-studio.mp4",
    url: site.social.instagram,
    platform: "instagram",
  },
  {
    id: "bmw-540i",
    title: { sr: "Od blata do zlata — BMW 540i", en: "Full transformation — BMW 540i" },
    poster: "/videos/bmw-540i.jpg",
    video: "/videos/bmw-540i.mp4",
    url: site.social.tiktok,
    platform: "tiktok",
  },
  {
    id: "dubinsko-ekstrakcija",
    title: { sr: "Dubinsko pranje sedišta ekstrakcijom", en: "Deep seat extraction cleaning" },
    poster: "/videos/dubinsko-ekstrakcija.jpg",
    video: "/videos/dubinsko-ekstrakcija.mp4",
    url: site.social.instagram,
    platform: "instagram",
  },
  {
    id: "polimerizacija-farova",
    title: { sr: "Polimerizacija farova parom", en: "Vapor headlight restoration" },
    poster: "/videos/polimerizacija-farova.jpg",
    video: "/videos/polimerizacija-farova.mp4",
    url: site.social.tiktok,
    platform: "tiktok",
  },
  {
    id: "poliranje-rupes",
    title: { sr: "Mašinsko poliranje laka — Rupes", en: "Machine paint polishing — Rupes" },
    poster: "/videos/poliranje-rupes.jpg",
    video: "/videos/poliranje-rupes.mp4",
    url: site.social.instagram,
    platform: "instagram",
  },
  {
    id: "ciscenje-parom",
    title: { sr: "Dezinfekcija i čišćenje parom", en: "Steam cleaning & sanitization" },
    poster: "/videos/ciscenje-parom.jpg",
    video: "/videos/ciscenje-parom.mp4",
    url: site.social.tiktok,
    platform: "tiktok",
  },
  {
    id: "skoda-sjaj",
    title: { sr: "Škoda — duboki sjaj posle zaštite", en: "Škoda — deep gloss after coating" },
    poster: "/videos/skoda-sjaj.jpg",
    video: "/videos/skoda-sjaj.mp4",
    url: site.social.instagram,
    platform: "instagram",
  },
  {
    id: "skoda-refleksija",
    title: { sr: "Ogledalska refleksija na crnom laku", en: "Mirror reflection on black paint" },
    poster: "/videos/skoda-refleksija.jpg",
    video: "/videos/skoda-refleksija.mp4",
    url: site.social.instagram,
    platform: "instagram",
  },
];

/** Brojke na početnoj strani (animirani brojači). */
export const stats: { value: number; suffix: string; label: Localized }[] = [
  { value: 500, suffix: "+", label: { sr: "Zadovoljnih klijenata", en: "Happy clients" } },
  // Studio je osnovan 2023. (vidi timeline u data/team.ts)
  { value: 3, suffix: "+", label: { sr: "Godina iskustva", en: "Years of experience" } },
  { value: 2, suffix: "", label: { sr: "Stručnjaka", en: "Specialists" } },
  { value: 100, suffix: "%", label: { sr: "Garancija kvaliteta", en: "Quality guarantee" } },
];
