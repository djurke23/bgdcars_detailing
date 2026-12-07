import type { Localized, VehicleSize } from "./types";

/**
 * Cena stavke:
 *  - `bySize`: različita cena za mali / srednji / veliki auto
 *  - `from`:   početna cena ("od"), ista za sve veličine
 *  - `fixed`:  ista cena za sve veličine
 */
export type Price =
  | { type: "bySize"; small: number; medium: number; large: number }
  | { type: "from"; amount: number }
  | { type: "fixed"; amount: number };

export type PriceItem = {
  id: string;
  name: Localized;
  note?: Localized;
  price: Price;
};

export type PriceGroup = {
  id: string;
  /** Slug usluge iz data/services.ts — za link "detaljnije" i za formu za zakazivanje. */
  serviceSlug: string;
  title: Localized;
  /** U kalkulatoru može da se izabere samo jedna stavka iz grupe (npr. jedan nivo poliranja). */
  exclusive: boolean;
  items: PriceItem[];
};

export const sizeCategories: Record<VehicleSize, { label: Localized; short: Localized; examples: Localized }> = {
  small: {
    label: { sr: "Mali auto", en: "Small car" },
    short: { sr: "Mali", en: "Small" },
    examples: { sr: "Golf, Polo, Clio, Yaris, Fabia, A3, Serija 1", en: "Golf, Polo, Clio, Yaris, Fabia, A3, 1 Series" },
  },
  medium: {
    label: { sr: "Srednji auto", en: "Medium car" },
    short: { sr: "Srednji", en: "Medium" },
    examples: { sr: "Passat, A6, Octavia, Serija 3/5, C/E klasa", en: "Passat, A6, Octavia, 3/5 Series, C/E-Class" },
  },
  large: {
    label: { sr: "Veliki auto", en: "Large car" },
    short: { sr: "Veliki", en: "Large" },
    examples: { sr: "X5, Q7, GLE, Touareg, SUV i kombi vozila", en: "X5, Q7, GLE, Touareg, SUVs and vans" },
  },
};

export const priceGroups: PriceGroup[] = [
  {
    id: "polishing",
    serviceSlug: "poliranje",
    title: { sr: "Poliranje", en: "Paint polishing" },
    exclusive: true,
    items: [
      { id: "polish-1", name: { sr: "Jednoslojno poliranje", en: "Single-stage polish" }, price: { type: "bySize", small: 130, medium: 150, large: 180 } },
      { id: "polish-2", name: { sr: "Dvoslojno poliranje", en: "Two-stage polish" }, price: { type: "bySize", small: 170, medium: 210, large: 240 } },
      { id: "polish-3", name: { sr: "Troslojno poliranje", en: "Three-stage polish" }, price: { type: "bySize", small: 230, medium: 270, large: 300 } },
      { id: "polish-4", name: { sr: "Višeslojno poliranje", en: "Multi-stage polish" }, price: { type: "bySize", small: 280, medium: 330, large: 360 } },
    ],
  },
  {
    id: "ceramic",
    serviceSlug: "keramicka-zastita",
    title: { sr: "Keramička zaštita", en: "Ceramic coating" },
    exclusive: true,
    items: [
      { id: "ceramic-12", name: { sr: "Keramika — 12 meseci", en: "Ceramic — 12 months" }, price: { type: "bySize", small: 100, medium: 120, large: 140 } },
      { id: "ceramic-24", name: { sr: "Keramika — 24 meseca", en: "Ceramic — 24 months" }, price: { type: "from", amount: 250 } },
      { id: "ceramic-36", name: { sr: "Keramika — 36 meseci", en: "Ceramic — 36 months" }, price: { type: "from", amount: 300 } },
      { id: "ceramic-60", name: { sr: "Keramika — 60 meseci", en: "Ceramic — 60 months" }, price: { type: "from", amount: 400 } },
    ],
  },
  {
    id: "deep-wash",
    serviceSlug: "dubinsko-pranje",
    title: { sr: "Dubinsko čišćenje", en: "Deep cleaning" },
    exclusive: false,
    items: [{ id: "deep-wash", name: { sr: "Dubinsko čišćenje (enterijer + eksterijer)", en: "Deep clean (interior + exterior)" }, price: { type: "bySize", small: 100, medium: 120, large: 140 } }],
  },
  {
    id: "interior",
    serviceSlug: "detailing-enterijera",
    title: { sr: "Detailing enterijera", en: "Interior detailing" },
    exclusive: false,
    items: [{ id: "interior", name: { sr: "Detailing enterijera", en: "Interior detailing" }, price: { type: "bySize", small: 30, medium: 45, large: 60 } }],
  },
  {
    id: "exterior",
    serviceSlug: "detailing-eksterijera",
    title: { sr: "Detailing eksterijera", en: "Exterior detailing" },
    exclusive: false,
    items: [{ id: "exterior", name: { sr: "Detailing eksterijera", en: "Exterior detailing" }, price: { type: "bySize", small: 10, medium: 15, large: 20 } }],
  },
  {
    id: "headlights",
    serviceSlug: "polimerizacija-farova",
    title: { sr: "Polimerizacija farova", en: "Headlight restoration" },
    exclusive: false,
    items: [
      {
        id: "headlights",
        name: { sr: "Polimerizacija farova", en: "Headlight restoration" },
        note: { sr: "Bilo koji tip farova", en: "Any headlight type" },
        price: { type: "fixed", amount: 60 },
      },
    ],
  },
];

export const allPriceItems = priceGroups.flatMap((g) => g.items.map((item) => ({ ...item, group: g })));

export function priceFor(price: Price, size: VehicleSize): number {
  return price.type === "bySize" ? price[size] : price.amount;
}
