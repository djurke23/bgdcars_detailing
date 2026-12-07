import type { Localized } from "./types";

export type BeforeAfterId = "polishing" | "ceramic" | "interior" | "wheels" | "headlights";

export type BeforeAfterPair = {
  id: BeforeAfterId;
  label: Localized;
  before: string;
  after: string;
  alt: Localized;
};

/** Slike u /public/before-after — obe slike u paru moraju imati iste dimenzije (preporuka 1600×1000). */
export const beforeAfter: BeforeAfterPair[] = [
  {
    id: "polishing",
    label: { sr: "Eksterijer", en: "Exterior" },
    before: "/before-after/poliranje-before.jpg",
    after: "/before-after/poliranje-after.jpg",
    alt: { sr: "Porsche Cayenne pre i posle detailinga eksterijera", en: "Porsche Cayenne before and after exterior detailing" },
  },
  {
    id: "ceramic",
    label: { sr: "Keramika", en: "Ceramic" },
    before: "/before-after/keramika-before.jpg",
    after: "/before-after/keramika-after.jpg",
    alt: { sr: "Porsche Cayenne pre i posle keramičke zaštite (hidrofobnost)", en: "Porsche Cayenne before and after ceramic coating" },
  },
  {
    id: "interior",
    label: { sr: "Enterijer", en: "Interior" },
    before: "/before-after/enterijer-before.jpg",
    after: "/before-after/enterijer-after.jpg",
    alt: { sr: "Zadnja kožna sedišta pre i posle dubinskog čišćenja", en: "Rear leather seats before and after deep cleaning" },
  },
  {
    id: "wheels",
    label: { sr: "Felne", en: "Wheels" },
    before: "/before-after/felne-before.jpg",
    after: "/before-after/felne-after.jpg",
    alt: { sr: "Porsche felna i čeljust pre i posle čišćenja", en: "Porsche wheel and caliper before and after cleaning" },
  },
  {
    id: "headlights",
    label: { sr: "Farovi", en: "Headlights" },
    before: "/before-after/farovi-before.jpg",
    after: "/before-after/farovi-after.jpg",
    alt: { sr: "Farovi pre i posle polimerizacije", en: "Headlights before and after restoration" },
  },
];
