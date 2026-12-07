import type { Localized } from "./types";

export type TeamMember = {
  name?: string;
  role: Localized;
  bio: Localized;
  image?: string;
};

export const teamPhoto = {
  src: "/images/about/team-duo.jpg",
  width: 1024,
  height: 536,
  alt: {
    sr: "Osnivači BGD Cars Detailing studija ispred logotipa u radionici",
    en: "BGD Cars Detailing founders in front of the studio wall logo",
  } satisfies Localized,
};

// TODO: po želji upisati imena osnivača u polje `name`.
export const team: TeamMember[] = [
  {
    role: { sr: "Suosnivač · Eksterijer i keramika", en: "Co-founder · Exterior & ceramic coating" },
    bio: {
      sr: "Specijalizovan za korekciju laka i keramičku zaštitu. Svaki auto tretira kao sopstveni.",
      en: "Specialised in paint correction and ceramic coatings. Treats every car like their own.",
    },
  },
  {
    role: { sr: "Suosnivač · Enterijer i PPF", en: "Co-founder · Interior & PPF" },
    bio: {
      sr: "Zadužen za enterijer, polimerizaciju farova i postavljanje PPF folije bez ijednog mehurića.",
      en: "In charge of interiors, headlight restoration and bubble-free PPF installation.",
    },
  },
];

export const studioPhotos: { src: string; alt: Localized }[] = [
  { src: "/images/about/studio-1.jpg", alt: { sr: "Škoda Octavia vRS u radnom prostoru BGD Cars Detailing studija", en: "Škoda Octavia vRS inside the BGD Cars Detailing studio" } },
  { src: "/images/about/studio-2.jpg", alt: { sr: "VW Golf 5 GTI pod heksagonalnom LED rasvetom studija", en: "VW Golf 5 GTI under hexagonal studio LED lighting" } },
  { src: "/images/about/studio-3.jpg", alt: { sr: "Odsjaj heksagonalne rasvete na poliranom laku", en: "Hexagonal lighting reflection on polished paint" } },
];

export const timeline: { year: string; title: Localized }[] = [
  { year: "2015", title: { sr: "Osnivanje BGD Cars zajednice", en: "Founding of the BGD Cars community" } },
  { year: "2023", title: { sr: "Osnivanje BGDCARS Detailing studija", en: "Founding of BGDCARS Detailing studio" } },
  { year: "2024", title: { sr: "Proširenje studija i opreme", en: "Studio & equipment expansion" } },
  { year: "2025", title: { sr: "Pokretanje BGD Cars Auto Kluba", en: "Launch of the BGD Cars Auto Club" } },
  { year: "2026", title: { sr: "500+ zadovoljnih klijenata", en: "500+ satisfied clients" } },
];
