import type { GalleryCategory } from "./gallery";
import type { BeforeAfterId } from "./before-after";
import type { Localized } from "./types";

export type ServiceIconName = "ceramic" | "polish" | "wash" | "exterior" | "interior" | "headlights" | "engine" | "ppf";

export type Service = {
  slug: string;
  icon: ServiceIconName;
  image: string;
  /** Prikazuje se u sekciji "Usluge" na početnoj strani (redosled iz niza). */
  featured: boolean;
  /** Početna cena u evrima. `null` = cena na upit. */
  priceFrom: number | null;
  /** `true` = cena je fiksna (prikazuje se "€60" umesto "od €60"). */
  fixedPrice?: boolean;
  galleryCategory?: GalleryCategory;
  beforeAfter?: BeforeAfterId;
  title: Localized;
  short: Localized;
  intro: Localized<string[]>;
  includes: Localized<string[]>;
  duration: Localized;
  forWhom: Localized;
  /** Opcioni plan rada po danima/fazama. */
  process?: Localized<{ title: string; text: string }[]>;
  benefits?: Localized<string[]>;
};

export const services: Service[] = [
  {
    slug: "keramicka-zastita",
    icon: "ceramic",
    image: "/images/services/keramicka-zastita.jpg",
    featured: true,
    priceFrom: 120,
    galleryCategory: "ceramic",
    beforeAfter: "ceramic",
    title: { sr: "Keramička zaštita", en: "Ceramic coating" },
    short: {
      sr: "SiO2 premaz koji se hemijski vezuje za lak — dubok sjaj, hidrofobnost i zaštita do 5 godina.",
      en: "An SiO2 coating that chemically bonds to the paint — deep gloss, hydrophobic finish and up to 5 years of protection.",
    },
    intro: {
      sr: [
        "Keramička zaštita je tečni premaz na bazi silicijum-dioksida (SiO2) koji stvara hemijsku vezu sa lakom vozila. Kada se stvrdne, formira tvrd, providan sloj koji štiti boju od UV zračenja, kiselih kiša, ptičjeg izmeta, smole i agresivnih hemikalija.",
        "Površina postaje izrazito hidrofobna — voda se skuplja u kapljice i otiče noseći prljavštinu sa sobom, pa se auto sporije prlja i mnogo lakše pere. Keramička zaštita u Beogradu kod nas dolazi u paketima od 12 do 60 meseci trajnosti.",
      ],
      en: [
        "A ceramic coating is a liquid, silicon-dioxide (SiO2) based layer that forms a chemical bond with your car's clear coat. Once cured, it creates a hard, transparent shield that protects the paint from UV rays, acid rain, bird droppings, tree sap and harsh chemicals.",
        "The surface becomes strongly hydrophobic — water beads up and rolls off taking dirt with it, so the car stays clean longer and is much easier to wash. We offer ceramic coating packages in Belgrade with 12 to 60 months of durability.",
      ],
    },
    includes: {
      sr: [
        "Detaljno ručno pranje i hemijska dekontaminacija",
        "Mehanička dekontaminacija glinom (clay)",
        "Korekcija laka — poliranje po potrebi",
        "IPA brisanje za savršeno čistu površinu",
        "Nanošenje keramike sloj po sloj",
        "Kuring u kontrolisanim uslovima",
        "Finalna inspekcija pod svetlima i saveti za održavanje",
      ],
      en: [
        "Thorough hand wash and chemical decontamination",
        "Mechanical decontamination with clay",
        "Paint correction — polishing as needed",
        "IPA wipe-down for a perfectly clean surface",
        "Layer-by-layer ceramic application",
        "Curing in controlled conditions",
        "Final inspection under lights and aftercare advice",
      ],
    },
    duration: { sr: "2–3 dana", en: "2–3 days" },
    forWhom: {
      sr: "Za nove automobile koje želite da sačuvate od prvog dana i za vozila posle poliranja kojima treba dugotrajna zaštita.",
      en: "For new cars you want to protect from day one and for freshly polished vehicles that need long-lasting protection.",
    },
    process: {
      sr: [
        { title: "Dan 1", text: "Pranje, dekontaminacija i poliranje laka." },
        { title: "Dan 2", text: "Nanošenje keramičke zaštite i kuring." },
        { title: "Dan 3", text: "Finalna inspekcija, preuzimanje i saveti za održavanje." },
      ],
      en: [
        { title: "Day 1", text: "Wash, decontamination and paint polishing." },
        { title: "Day 2", text: "Ceramic coating application and curing." },
        { title: "Day 3", text: "Final inspection, handover and aftercare advice." },
      ],
    },
    benefits: {
      sr: ["Trajnost 12–60 meseci", "Zaštita od UV zraka i hemikalija", "Izražen hidrofobni efekat", "Dubok, staklast sjaj"],
      en: ["12–60 months of durability", "UV and chemical protection", "Strong hydrophobic effect", "Deep, glass-like gloss"],
    },
  },
  {
    slug: "poliranje",
    icon: "polish",
    image: "/images/services/poliranje.jpg",
    featured: true,
    priceFrom: 130,
    galleryCategory: "polishing",
    beforeAfter: "polishing",
    title: { sr: "Poliranje", en: "Paint polishing" },
    short: {
      sr: "Uklanjanje ogrebotina, swirl markova i oksidacije — od jednoslojnog do višeslojnog poliranja.",
      en: "Removal of scratches, swirl marks and oxidation — from single-stage to multi-stage polishing.",
    },
    intro: {
      sr: [
        "Poliranje automobila je mašinska korekcija laka kojom se uklanja tanak sloj oštećenog laka zajedno sa ogrebotinama, swirl markovima (krugovima od pranja na četkama), hologramima i oksidacijom.",
        "U zavisnosti od stanja boje radimo jednoslojno, dvoslojno, troslojno ili višeslojno poliranje. Pre početka merimo debljinu laka da bi korekcija bila bezbedna, a rezultat je dubina boje i sjaj kao iz salona.",
      ],
      en: [
        "Paint polishing is a machine correction of the clear coat that removes a thin layer of damaged paint together with scratches, swirl marks (from automatic car washes), holograms and oxidation.",
        "Depending on the paint condition we perform single-, two-, three- or multi-stage polishing. We measure paint thickness before we start so the correction is always safe — the result is showroom depth and gloss.",
      ],
    },
    includes: {
      sr: [
        "Pranje i dekontaminacija laka",
        "Merenje debljine laka",
        "Maskiranje plastike, gume i ivica",
        "Korekcija u jednom ili više koraka",
        "Završno poliranje za maksimalan sjaj",
        "Zaštita voskom ili sealantom",
      ],
      en: [
        "Wash and paint decontamination",
        "Paint thickness measurement",
        "Masking of trim, rubber and edges",
        "One- or multi-step correction",
        "Finishing polish for maximum gloss",
        "Wax or sealant protection",
      ],
    },
    duration: { sr: "1–2 dana", en: "1–2 days" },
    forWhom: {
      sr: "Za automobile sa izbledelom bojom, ogrebotinama i swirl markovima, pre prodaje vozila ili pre nanošenja keramike.",
      en: "For cars with faded paint, scratches and swirl marks, before selling a car or before a ceramic coating.",
    },
  },
  {
    slug: "dubinsko-pranje",
    icon: "wash",
    image: "/images/services/dubinsko-pranje.jpg",
    featured: true,
    priceFrom: 100,
    galleryCategory: "interior",
    beforeAfter: "interior",
    title: { sr: "Dubinsko pranje (Deep Wash)", en: "Deep wash" },
    short: {
      sr: "Kompletno dubinsko pranje auta spolja i iznutra, sa dezinfekcijom i osvežavanjem kabine.",
      en: "A complete inside-and-out deep clean, with cabin disinfection and refresh.",
    },
    intro: {
      sr: [
        "Dubinsko pranje auta je temeljno čišćenje enterijera i eksterijera. Sedišta, tepisi i plafon se dubinski peru ekstraktorom, plastika se čisti i neguje, a kabina se dezinfikuje i osvežava.",
        "Spolja auto prolazi kroz ručno pranje u dve kofe, čišćenje felni i pragova, pa se lak štiti brzim sealantom. Idealno je za vozila koja se dugo nisu temeljno čistila ili pre prodaje.",
      ],
      en: [
        "A deep wash is a thorough clean of both interior and exterior. Seats, carpets and headliner are deep-cleaned with an extractor, plastics are cleaned and dressed, and the cabin is disinfected and refreshed.",
        "Outside, the car gets a two-bucket hand wash, wheel and sill cleaning, and a quick sealant to protect the paint. Ideal for cars that haven't been properly cleaned in a while, or before a sale.",
      ],
    },
    includes: {
      sr: [
        "Usisavanje i dubinsko pranje sedišta i tepiha",
        "Čišćenje plafona, vrata i gepeka",
        "Čišćenje i nega plastike",
        "Dezinfekcija i neutralizacija mirisa",
        "Ručno pranje eksterijera i felni",
        "Zaštita laka brzim sealantom",
      ],
      en: [
        "Vacuuming and deep cleaning of seats and carpets",
        "Headliner, door panel and trunk cleaning",
        "Plastic cleaning and dressing",
        "Disinfection and odour neutralisation",
        "Exterior and wheel hand wash",
        "Quick sealant paint protection",
      ],
    },
    duration: { sr: "5–7 sati", en: "5–7 hours" },
    forWhom: {
      sr: "Za porodične automobile, vozila sa kućnim ljubimcima, pre prodaje ili posle kupovine polovnog auta.",
      en: "For family cars, cars with pets, before selling or right after buying a used car.",
    },
  },
  {
    slug: "ppf-folija",
    icon: "ppf",
    image: "/images/services/ppf-folija.jpg",
    featured: true,
    priceFrom: null,
    galleryCategory: "ppf",
    title: { sr: "PPF zaštitna folija", en: "PPF paint protection film" },
    short: {
      sr: "Providna, samoregenerišuća folija koja štiti lak od kamenčića i ogrebotina — postavljena bez mehurića.",
      en: "A clear, self-healing film that protects paint from stone chips and scratches — installed bubble-free.",
    },
    intro: {
      sr: [
        "PPF (Paint Protection Film) je providna poliuretanska folija koja fizički štiti lak od udaraca kamenčića, ogrebotina, insekata i habanja. Kvalitetne folije imaju samoregenerišući sloj — sitne ogrebotine nestaju pod toplotom.",
        "Foliju postavljamo precizno, bez mehurića i vidljivih spojeva, na najugroženije delove (prednji branik, hauba, retrovizori, pragovi) ili na celo vozilo.",
      ],
      en: [
        "PPF (Paint Protection Film) is a clear polyurethane film that physically protects your paint from stone chips, scratches, bug splatter and wear. Premium films have a self-healing top layer — light scratches disappear with heat.",
        "We install the film precisely, bubble-free and with no visible seams, on high-impact areas (front bumper, bonnet, mirrors, sills) or on the whole car.",
      ],
    },
    includes: {
      sr: [
        "Pranje i dekontaminacija",
        "Priprema površine i poliranje po potrebi",
        "Precizno krojenje folije",
        "Postavljanje bez mehurića i zavijanje ivica",
        "Kontrola posle 24 sata",
      ],
      en: [
        "Wash and decontamination",
        "Surface preparation and polishing if needed",
        "Precise film cutting",
        "Bubble-free installation with wrapped edges",
        "24-hour follow-up check",
      ],
    },
    duration: { sr: "1–4 dana, zavisno od paketa", en: "1–4 days, depending on package" },
    forWhom: {
      sr: "Za nove i skupe automobile, vozila koja mnogo idu autoputem i za sve koji žele najjaču fizičku zaštitu laka.",
      en: "For new and high-end cars, cars that do a lot of motorway miles, and anyone who wants the strongest physical paint protection.",
    },
  },
  {
    slug: "polimerizacija-farova",
    icon: "headlights",
    image: "/images/services/polimerizacija-farova.jpg",
    featured: true,
    priceFrom: 60,
    fixedPrice: true,
    galleryCategory: "headlights",
    beforeAfter: "headlights",
    title: { sr: "Polimerizacija farova", en: "Headlight restoration" },
    short: {
      sr: "Vraćamo providnost požutelim i zamućenim farovima — bolja vidljivost noću i lepši izgled auta.",
      en: "We restore clarity to yellowed, cloudy headlights — better night visibility and a sharper-looking car.",
    },
    intro: {
      sr: [
        "Farovi vremenom požute i zamute se zbog UV zračenja, koje razgrađuje fabrički zaštitni sloj plastike. To ne utiče samo na izgled — mutni farovi značajno smanjuju jačinu svetla i vidljivost noću.",
        "Polimerizacijom farova uklanjamo oštećeni sloj, poliramo plastiku do pune providnosti i nanosimo novi zaštitni sloj. Uz keramičku zaštitu farova rezultat traje 12 meseci.",
      ],
      en: [
        "Over time headlights turn yellow and cloudy because UV radiation breaks down the factory protective layer of the plastic. It's not just cosmetic — hazy headlights significantly reduce light output and night visibility.",
        "During headlight restoration we remove the damaged layer, polish the lens back to full clarity and apply a new protective coat. With ceramic headlight protection the result lasts 12 months.",
      ],
    },
    includes: {
      sr: ["Temeljno čišćenje farova", "Maskiranje okolnog laka", "Brušenje u više granulacija", "Poliranje do pune providnosti", "Zaštitni sloj (polimer ili keramika)"],
      en: ["Thorough headlight cleaning", "Masking of surrounding paint", "Multi-grit wet sanding", "Polishing to full clarity", "Protective layer (polymer or ceramic)"],
    },
    duration: { sr: "1–2 sata", en: "1–2 hours" },
    forWhom: {
      sr: "Za sve automobile sa požutelim ili mutnim farovima, pre tehničkog pregleda ili prodaje vozila.",
      en: "For any car with yellowed or cloudy headlights, before a roadworthiness test or a sale.",
    },
    benefits: {
      sr: ["Bolja vidljivost noću", "Keramička zaštita traje 12 meseci", "Cena €60 za bilo koji tip farova"],
      en: ["Better night visibility", "Ceramic protection lasts 12 months", "€60 for any headlight type"],
    },
  },
  {
    slug: "detailing-enterijera",
    icon: "interior",
    image: "/images/services/detailing-enterijera.jpg",
    featured: true,
    priceFrom: 30,
    galleryCategory: "interior",
    beforeAfter: "interior",
    title: { sr: "Detailing enterijera", en: "Interior detailing" },
    short: {
      sr: "Detaljno čišćenje i nega kabine pH-neutralnim sredstvima bezbednim za kožu, tkaninu i plastiku.",
      en: "Detailed cabin cleaning and care with pH-neutral products safe for leather, fabric and plastics.",
    },
    intro: {
      sr: [
        "Detailing enterijera je precizno čišćenje svakog detalja kabine — od ventilacionih otvora i šavova na sedištima do pragova i gepeka. Koristimo isključivo pH-neutralna sredstva koja su bezbedna za kožu, tkaninu, alkantaru i plastiku.",
        "Koža se čisti i hrani kremom koja vraća mekoću i štiti od pucanja, a plastika dobija prirodan, mat izgled bez masnog sjaja.",
      ],
      en: [
        "Interior detailing is a precise clean of every corner of the cabin — from air vents and seat stitching to door sills and the trunk. We only use pH-neutral products that are safe for leather, fabric, Alcantara and plastics.",
        "Leather is cleaned and conditioned to restore softness and prevent cracking, while plastics get a natural matte finish without greasy shine.",
      ],
    },
    includes: {
      sr: ["Temeljno usisavanje", "Čišćenje detalja četkicama i parom", "Čišćenje i nega kože", "Čišćenje i dresing plastike", "Čišćenje stakala iznutra"],
      en: ["Thorough vacuuming", "Detail brushing and steam cleaning", "Leather cleaning and conditioning", "Plastic cleaning and dressing", "Interior glass cleaning"],
    },
    duration: { sr: "2–4 sata", en: "2–4 hours" },
    forWhom: {
      sr: "Za svakoga ko želi čist, svež i negovan enterijer — redovno na 3–4 meseca.",
      en: "For anyone who wants a clean, fresh and cared-for cabin — ideally every 3–4 months.",
    },
  },
  {
    slug: "detailing-eksterijera",
    icon: "exterior",
    image: "/images/services/detailing-eksterijera.jpg",
    featured: false,
    priceFrom: 10,
    galleryCategory: "polishing",
    beforeAfter: "wheels",
    title: { sr: "Detailing eksterijera", en: "Exterior detailing" },
    short: {
      sr: "Bezbedno ručno pranje, čišćenje felni i guma i brza zaštita laka za sjaj koji traje.",
      en: "Safe hand wash, wheel and tyre cleaning, and quick paint protection for lasting shine.",
    },
    intro: {
      sr: [
        "Detailing eksterijera je pravilno, bezbedno pranje koje ne ostavlja ogrebotine: pretpranje aktivnom penom, pranje metodom dve kofe mekanom rukavicom i sušenje mikrofiberom.",
        "Felne i gume čistimo posebnim sredstvima, a gume dobijaju dresing. Na kraju lak dobija sloj brze zaštite za dodatni sjaj i lakše sledeće pranje.",
      ],
      en: [
        "Exterior detailing is a proper, scratch-free wash: snow foam pre-wash, two-bucket hand wash with a soft mitt and microfibre drying.",
        "Wheels and tyres are cleaned with dedicated products and the tyres are dressed. Finally, the paint gets a quick protective layer for extra gloss and easier washing next time.",
      ],
    },
    includes: {
      sr: ["Pretpranje aktivnom penom", "Ručno pranje metodom dve kofe", "Čišćenje felni i guma", "Sušenje mikrofiberom", "Dresing guma i brza zaštita laka"],
      en: ["Snow foam pre-wash", "Two-bucket hand wash", "Wheel and tyre cleaning", "Microfibre drying", "Tyre dressing and quick paint protection"],
    },
    duration: { sr: "1–2 sata", en: "1–2 hours" },
    forWhom: {
      sr: "Za redovno održavanje, posebno za automobile sa keramičkom zaštitom ili posle poliranja.",
      en: "For regular maintenance — especially for ceramic-coated or freshly polished cars.",
    },
  },
  {
    slug: "pranje-motora",
    icon: "engine",
    image: "/images/services/pranje-motora.jpg",
    featured: false,
    priceFrom: null,
    title: { sr: "Pranje motora (Engine Bay)", en: "Engine bay cleaning" },
    short: {
      sr: "Bezbedno čišćenje motornog prostora parom i specijalnim četkicama, uz zaštitu elektronike.",
      en: "Safe engine bay cleaning with steam and detailing brushes, with full electronics protection.",
    },
    intro: {
      sr: [
        "Pranje motora radimo bez visokog pritiska koji može da ošteti elektroniku. Osetljive komponente se prvo zaštite, a nečistoće i masnoća se uklanjaju specijalnim četkicama, sredstvima i paročistačem.",
        "Na kraju se plastika i gume u motornom prostoru tretiraju dresingom koji vraća izgled i štiti od isušivanja.",
      ],
      en: [
        "We clean engine bays without high pressure that could damage electronics. Sensitive components are protected first, then dirt and grease are removed with dedicated brushes, products and a steam cleaner.",
        "Finally, plastics and rubber in the engine bay are treated with a dressing that restores their look and prevents drying out.",
      ],
    },
    includes: {
      sr: ["Zaštita elektronike i priključaka", "Odmašćivanje specijalnim sredstvima", "Čišćenje četkicama i paročistačem", "Sušenje kompresovanim vazduhom", "Dresing plastike i gume"],
      en: ["Protection of electronics and connectors", "Degreasing with dedicated products", "Brush and steam cleaning", "Compressed-air drying", "Plastic and rubber dressing"],
    },
    duration: { sr: "1–2 sata", en: "1–2 hours" },
    forWhom: {
      sr: "Pre prodaje vozila, posle servisa ili za sve koji vole da im auto bude uredan i ispod haube.",
      en: "Before selling a car, after a service, or for anyone who wants their car spotless under the bonnet too.",
    },
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export const featuredServices = services.filter((s) => s.featured);
