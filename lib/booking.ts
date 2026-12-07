import { z } from "zod";
import { allPriceItems, priceFor } from "@/data/pricing";
import { services } from "@/data/services";
import { l, VEHICLE_SIZES, type VehicleSize } from "@/data/types";
import type { Locale } from "@/i18n/routing";

const serviceSlugs = services.map((s) => s.slug) as [string, ...string[]];

/** Danas u formatu YYYY-MM-DD (lokalno vreme pregledača / servera). */
export function todayISO(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/**
 * Zajednička šema za formu (klijent) i API rutu (server).
 * Poruke grešaka su u messages/*.json (contact.form.errors.<polje>).
 */
export const bookingSchema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s/().-]{6,20}$/),
  email: z.union([z.literal(""), z.email().max(120)]),
  car: z.string().trim().min(2).max(80),
  size: z.enum(VEHICLE_SIZES as [VehicleSize, ...VehicleSize[]]),
  services: z.array(z.enum(serviceSlugs)).min(1),
  // Tolerancija od jednog dana zbog vremenskih zona između klijenta i servera
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .refine((v) => v >= todayISO(-1)),
  note: z.string().max(1500),
});

export type BookingInput = z.infer<typeof bookingSchema>;

export type BookingLabels = {
  heading: string;
  name: string;
  phone: string;
  email: string;
  car: string;
  size: string;
  services: string;
  date: string;
  note: string;
  sizes: Record<VehicleSize, string>;
};

/** Formatirana poruka za WhatsApp / email. */
export function formatBookingMessage(data: BookingInput, labels: BookingLabels, locale: Locale) {
  const serviceNames = data.services.map((slug) => {
    const s = services.find((x) => x.slug === slug);
    return s ? l(s.title, locale) : slug;
  });
  const lines = [
    `*${labels.heading}*`,
    "",
    `${labels.name}: ${data.name}`,
    `${labels.phone}: ${data.phone}`,
    data.email ? `${labels.email}: ${data.email}` : null,
    `${labels.car}: ${data.car}`,
    `${labels.size}: ${labels.sizes[data.size]}`,
    `${labels.services}: ${serviceNames.join(", ")}`,
    `${labels.date}: ${data.date.split("-").reverse().join(".")}`,
    data.note ? `${labels.note}: ${data.note}` : null,
  ];
  return lines.filter((x) => x !== null).join("\n");
}

/** Pretvara izbor iz kalkulatora (?items=polish-2,ceramic-24) u usluge + tekst napomene. */
export function fromCalculator(itemIds: string[], size: VehicleSize, locale: Locale, fromWord: string, totalLabel: string) {
  const items = allPriceItems.filter((i) => itemIds.includes(i.id));
  if (!items.length) return null;
  const slugs = [...new Set(items.map((i) => i.group.serviceSlug))];
  const total = items.reduce((sum, i) => sum + priceFor(i.price, size), 0);
  const hasFrom = items.some((i) => i.price.type === "from");
  const parts = items.map((i) => `${l(i.name, locale)} (${i.price.type === "from" ? `${fromWord} ` : ""}€${priceFor(i.price, size)})`);
  const note = `${parts.join("; ")}\n${totalLabel}: ${hasFrom ? `${fromWord} ` : ""}€${total}`;
  return { slugs, note };
}
