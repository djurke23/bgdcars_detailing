export type Partner = {
  name: string;
  url: string;
  /** Putanja do logoa u /public/partners (PNG/WebP, preporuka 400×200, providna pozadina). Bez logoa prikazuje se naziv. */
  logo?: string;
};

export const partners: Partner[] = [
  { name: "Posteri Automobila", url: "https://www.instagram.com/posteri_automobila/", logo: "/partners/posteri-automobila.jpg" },
  { name: "Auto Etiketa", url: "https://autoetiketa.com", logo: "/partners/auto-etiketa.png" },
  { name: "Lent.rs", url: "https://lent.rs", logo: "/partners/lent.png" },
  { name: "Omega Detailing", url: "https://omegadetailing.rs", logo: "/partners/omega-detailing.png" },
  { name: "G Rated", url: "https://lent.rs/work/g-rated", logo: "/partners/g-rated.jpg" },
  { name: "ProfiPrint", url: "https://profiprint011.com", logo: "/partners/profiprint.png" },
  { name: "Ghost Sim Racing", url: "https://www.instagram.com/ghost.simracing/", logo: "/partners/ghost-sim-racing.jpg" },
  { name: "Coding Garage", url: "https://coding-garage.rs", logo: "/partners/coding-garage.png" },
  { name: "BGDCARS Ads", url: "https://www.instagram.com/bgdcarsads/" },
  { name: "carFlo", url: "https://carflo.app" },
];
