import type { Localized } from "./types";

export type Review = {
  name: string;
  car?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: Localized;
  source: "google" | "instagram" | "facebook";
};

export const reviews: Review[] = [
  {
    name: "Djokovic",
    rating: 5,
    source: "google",
    text: {
      sr: "Odlicni momci, maksimalno ispostovali. Vrh odradjen posao za nizu cenu od konkurencije!",
      en: "Great guys, completely reliable. Top-notch work done for a lower price than the competition!",
    },
  },
  {
    name: "Lok1 _",
    rating: 5,
    source: "google",
    text: {
      sr: "Dobri momci, preporuka za saradnju!",
      en: "Great guys, highly recommend working with them!",
    },
  },
  {
    name: "Todorovic Sasa",
    rating: 5,
    source: "google",
    text: {
      sr: "Sjajni momci 👍",
      en: "Awesome guys 👍",
    },
  },
  {
    name: "Luka Djuric",
    rating: 5,
    source: "google",
    text: {
      sr: "Sve pohvale!",
      en: "All praise!",
    },
  },
  {
    name: "Petar Vidović",
    rating: 5,
    source: "google",
    text: {
      sr: "Najbolji 👍",
      en: "The best 👍",
    },
  },
  {
    name: "Aleksa Delibašić",
    rating: 5,
    source: "google",
    text: {
      sr: "Sve preporuke",
      en: "Highly recommended",
    },
  },
  {
    name: "Luka Tasić",
    rating: 5,
    source: "google",
    text: {
      sr: "BEST 👍🏻",
      en: "BEST 👍🏻",
    },
  },
];
