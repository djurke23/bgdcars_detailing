import type { Localized } from "./types";

export const clubPhotos: { src: string; width: number; height: number; title: Localized; alt: Localized }[] = [
  {
    src: "/images/club/tshirt.png",
    width: 1024,
    height: 682,
    title: { sr: "BGD Cars majica", en: "BGD Cars T-shirt" },
    alt: { sr: "Crna BGD Cars Auto Klub majica sa printom", en: "Black BGD Cars Auto Club printed T-shirt" },
  },
  {
    src: "/images/club/card.png",
    width: 813,
    height: 1024,
    title: { sr: "Članska karta", en: "Membership card" },
    alt: { sr: "BGD Cars Auto Klub članska karta — Zvuk motora, ritam srca", en: "BGD Cars Auto Club membership card" },
  },
  {
    src: "/images/club/sticker-1.png",
    width: 1024,
    height: 476,
    title: { sr: "Klub nalepnica", en: "Club sticker" },
    alt: { sr: "BGD Cars okrugla crvena nalepnica", en: "BGD Cars round red sticker" },
  },
  {
    src: "/images/club/sticker-2.png",
    width: 1024,
    height: 682,
    title: { sr: "Premium majica — prednja strana", en: "Premium T-shirt — front crest" },
    alt: { sr: "BGD Cars crna majica sa grbom na grudima", en: "BGD Cars black T-shirt with chest crest" },
  },
  {
    src: "/images/club/hoodie-set.jpg",
    width: 1024,
    height: 683,
    title: { sr: "Street Approved duks", en: "Street Approved hoodie" },
    alt: { sr: "BGD Cars Street Approved kolekcija dukserica", en: "BGD Cars Street Approved hoodie collection" },
  },
];

/** Linkovi zajednice. TODO: dodati poseban Instagram profil kluba ako postoji. */
export const clubLinks: { label: string; url: string; kind: "instagram" | "tiktok" | "youtube" }[] = [
  { label: "@bgdcarsdetailing", url: "https://www.instagram.com/bgdcarsdetailing/", kind: "instagram" },
  { label: "@bgdcarsads", url: "https://www.instagram.com/bgdcarsads/", kind: "instagram" },
  { label: "@bgdcarsdetailing", url: "https://www.tiktok.com/@bgdcarsdetailing", kind: "tiktok" },
  { label: "@bgdcars", url: "https://www.youtube.com/@bgdcars", kind: "youtube" },
];
