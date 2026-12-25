import type { Localized } from "./types";

export type FaqItem = { q: Localized; a: Localized };

/** Prvih 5 pitanja se prikazuje na početnoj, sva na stranici Usluge. */
export const faq: FaqItem[] = [
  {
    q: { sr: "Koliko traje keramička zaštita?", en: "How long does a ceramic coating take and last?" },
    a: {
      sr: "Proces traje 2–3 dana: prvog dana radimo pranje, dekontaminaciju i poliranje, drugog dana nanošenje keramike i kuring, a trećeg dana finalnu inspekciju. Sam premaz traje od 12 meseci do 5 godina, u zavisnosti od paketa i uz pravilno održavanje.",
      en: "The process takes 2–3 days: day one is washing, decontamination and polishing, day two is applying and curing the coating, and day three is the final inspection. The coating itself lasts from 12 months to 5 years depending on the package, with proper care.",
    },
  },
  {
    q: { sr: "Da li dajete garanciju na poliranje?", en: "Do you guarantee your polishing?" },
    a: {
      sr: "Da. Trajnost zavisi od održavanja: pranje na četkama ili prljavim sunđerom vraća ogrebotine. Uz našu edukaciju o pravilnom održavanju, rezultati traju godinama.",
      en: "Yes. Longevity depends on maintenance: brush car washes or dirty sponges bring scratches back. With our aftercare guidance, the results last for years.",
    },
  },
  {
    q: { sr: "Koja je razlika između voska i keramike?", en: "What's the difference between wax and ceramic?" },
    a: {
      sr: "Vosak je organska zaštita koja traje 3–6 meseci i daje topao sjaj, ali se lako skida. Keramika (SiO2) se hemijski vezuje za lak, mnogo je tvrđa i otpornija na hemikalije, UV zrake i ogrebotine, ima bolja hidrofobna svojstva i traje od 12 meseci do 5 godina, u zavisnosti od paketa.",
      en: "Wax is an organic protection that lasts 3–6 months and gives a warm glow, but wears off easily. Ceramic (SiO2) chemically bonds to the paint, is much harder and more resistant to chemicals, UV and scratches, is far more hydrophobic and lasts from 12 months to 5 years depending on the package.",
    },
  },
  {
    q: { sr: "Koja je razlika između poliranja i voskiranja?", en: "What's the difference between polishing and waxing?" },
    a: {
      sr: "Poliranje uklanja ogrebotine i nesavršenosti boje, dok voskiranje dodaje zaštitni sloj i sjaj preko postojećeg laka.",
      en: "Polishing removes scratches and paint imperfections, while waxing adds a protective layer and shine on top of the existing paint.",
    },
  },
  {
    q: { sr: "Kako da zakažem termin?", en: "How do I book an appointment?" },
    a: {
      sr: "Telefonom, WhatsApp-om, email-om ili preko forme na sajtu. Preporučujemo zakazivanje 5–7 dana unapred.",
      en: "By phone, WhatsApp, email or through the form on this website. We recommend booking 5–7 days in advance.",
    },
  },
  {
    q: { sr: "Da li detailing uklanja duboke ogrebotine?", en: "Does detailing remove deep scratches?" },
    a: {
      sr: "Detailing značajno smanjuje plitke ogrebotine, dok duboke (one koje su prošle kroz lak) mogu zahtevati reparaciju boje.",
      en: "Detailing significantly reduces light scratches, while deep ones (that go through the clear coat) may require paint repair.",
    },
  },
  {
    q: { sr: "Koliko često treba raditi detailing?", en: "How often should I get my car detailed?" },
    a: {
      sr: "Preporuka je na svakih 3–4 meseca, u zavisnosti od toga koliko i gde vozite.",
      en: "We recommend every 3–4 months, depending on how much and where you drive.",
    },
  },
  {
    q: { sr: "Da li radite pranje motora?", en: "Do you clean engine bays?" },
    a: {
      sr: "Da. Koristimo specijalne četkice i paročistač, štitimo elektroniku i na kraju tretiramo plastiku dresingom.",
      en: "Yes. We use dedicated brushes and a steam cleaner, protect the electronics and finish by dressing the plastics.",
    },
  },
];
