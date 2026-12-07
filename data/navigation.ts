import type { AppPathname } from "@/i18n/routing";

/** Glavna navigacija — nazivi su u messages/*.json pod "nav". */
export const mainNav = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/services", key: "services" },
  { href: "/pricing", key: "pricing" },
  { href: "/gallery", key: "gallery" },
  { href: "/club", key: "club" },
  { href: "/blog", key: "blog" },
  { href: "/contact", key: "contact" },
] as const satisfies readonly { href: AppPathname; key: string }[];

export type NavKey = (typeof mainNav)[number]["key"];
