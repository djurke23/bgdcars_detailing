import type { ImageAsset, Localized } from "./types";

export type GalleryCategory = "polishing" | "ceramic" | "interior" | "wheels" | "headlights" | "exterior" | "ppf";

export const galleryCategories: { id: GalleryCategory; label: Localized }[] = [
  { id: "polishing", label: { sr: "Poliranje", en: "Polishing" } },
  { id: "ceramic", label: { sr: "Keramika", en: "Ceramic" } },
  { id: "interior", label: { sr: "Enterijer", en: "Interior" } },
  { id: "wheels", label: { sr: "Felne i čeljusti", en: "Wheels & calipers" } },
  { id: "headlights", label: { sr: "Farovi", en: "Headlights" } },
  { id: "exterior", label: { sr: "Eksterijer", en: "Exterior" } },
  { id: "ppf", label: { sr: "PPF", en: "PPF" } },
];

export type GalleryItem = ImageAsset & {
  category: GalleryCategory;
  duration?: Localized;
  packageLabel?: Localized;
};

const categoryDefaults: Record<GalleryCategory, { duration: Localized; packageLabel: Localized }> = {
  polishing: {
    duration: { sr: "1–3 dana", en: "1–3 days" },
    packageLabel: { sr: "Korekcija i poliranje laka", en: "Paint correction & polishing" },
  },
  ceramic: {
    duration: { sr: "2–3 dana", en: "2–3 days" },
    packageLabel: { sr: "Poliranje + keramička zaštita", en: "Polish + ceramic coating" },
  },
  interior: {
    duration: { sr: "1 dan", en: "1 day" },
    packageLabel: { sr: "Dubinsko pranje i nega enterijera", en: "Deep interior detailing & care" },
  },
  wheels: {
    duration: { sr: "1 dan", en: "1 day" },
    packageLabel: { sr: "Detailing felni i čeljusti", en: "Wheel & caliper detailing" },
  },
  headlights: {
    duration: { sr: "2–3 sata", en: "2–3 hours" },
    packageLabel: { sr: "Poliranje i zaštita farova", en: "Headlight restoration & protection" },
  },
  exterior: {
    duration: { sr: "1 dan", en: "1 day" },
    packageLabel: { sr: "Detailing eksterijera", en: "Exterior detailing" },
  },
  ppf: {
    duration: { sr: "2–5 dana", en: "2–5 days" },
    packageLabel: { sr: "PPF zaštitna folija", en: "PPF paint protection film" },
  },
};

const catLabel: Record<GalleryCategory, Localized> = Object.fromEntries(
  galleryCategories.map((c) => [c.id, c.label]),
) as Record<GalleryCategory, Localized>;

/**
 * Slike su u /public/gallery. Da dodate novu: ubacite fajl i dodajte red ispod
 * (width/height = stvarne dimenzije slike, zbog masonry rasporeda).
 * Prvih 6 slika se prikazuje u Instagram sekciji na početnoj.
 */
const raw: [file: string, category: GalleryCategory, w: number, h: number, alt: Localized][] = [
  ["g-01.jpg", "ceramic", 827, 1024, { sr: "Škoda Octavia vRS u BGD Cars Detailing studiju", en: "Škoda Octavia vRS in the BGD Cars Detailing studio" }],
  ["g-02.jpg", "polishing", 768, 1024, { sr: "Plavi VW Golf 5 GTI pod rasvetom studija", en: "Blue VW Golf 5 GTI under studio lighting" }],
  ["g-03.jpg", "interior", 768, 1024, { sr: "Kokpit i enterijer VW Golf 5 GTI", en: "VW Golf 5 GTI cockpit and interior" }],
  ["g-04.jpg", "polishing", 827, 1024, { sr: "Odsjaj u crnom laku posle poliranja", en: "Mirror reflection in black paint after polishing" }],
  ["g-05.jpg", "wheels", 827, 1024, { sr: "Zaštita felni, kočionih čeljusti i laka", en: "Wheel, brake caliper and paint protection" }],
  ["g-06.jpg", "interior", 768, 1024, { sr: "Dubinski oprana GTI karirana sedišta", en: "Deep-cleaned GTI plaid sports seats" }],
  ["g-07.jpg", "exterior", 827, 1024, { sr: "Prednji kraj Škoda Octavia vRS u studiju", en: "Škoda Octavia vRS front end in the studio" }],
  ["g-08.jpg", "ceramic", 827, 1024, { sr: "Dubok sjaj crne haube i krila", en: "Deep gloss on black bonnet and fender" }],
  ["g-09.jpg", "interior", 768, 1024, { sr: "Očišćena kontrolna tabla i menjač", en: "Detailed dashboard and gear shifter" }],
  ["g-10.jpg", "ceramic", 827, 1024, { sr: "Zadnji kraj crne Octavie vRS sa keramikom", en: "Ceramic-coated black Octavia vRS rear quarter" }],
  ["g-11.jpg", "interior", 768, 1024, { sr: "Volan, pedale i patosnice posle detailinga", en: "Steering wheel, pedals and mats after detailing" }],
  ["g-12.jpg", "wheels", 953, 1024, { sr: "Rial felna i crvena kočiona čeljust u studiju", en: "Rial alloy wheel and red brake caliper in the studio" }],
  ["g-13.jpg", "wheels", 953, 1024, { sr: "Sveže ofarbana crvena kočiona čeljust", en: "Freshly painted glossy red brake caliper" }],
  ["g-14.jpg", "wheels", 953, 1024, { sr: "Detalj prednje kočione čeljusti", en: "Front brake caliper finish detail" }],
  ["g-15.jpg", "wheels", 953, 1024, { sr: "Zadnja kočiona čeljust i očišćen luk točka", en: "Rear brake caliper and cleaned wheel arch" }],
  ["g-16.jpg", "wheels", 953, 1024, { sr: "Felna posle čišćenja i zaštite", en: "Wheel after cleaning and caliper detailing" }],
  ["g-17.jpg", "wheels", 953, 1024, { sr: "Sjaj crvene kočione čeljusti izbliza", en: "Glossy red brake caliper close-up" }],
  ["g-18.jpg", "ceramic", 768, 1024, { sr: "Cupra Formentor VZ prednja maska i keramički sjaj", en: "Cupra Formentor VZ front grille and ceramic gloss" }],
  ["g-19.jpg", "ceramic", 768, 1024, { sr: "Cupra Formentor VZ — odsjaj heksagonalnih svetala", en: "Cupra Formentor VZ — hexagonal light reflection" }],
  ["g-20.jpg", "polishing", 768, 1024, { sr: "Cupra Formentor VZ u studiju posle poliranja", en: "Cupra Formentor VZ in the studio after polishing" }],
  ["g-21.jpg", "exterior", 768, 1024, { sr: "Cupra Formentor VZ bočni profil i zaštita laka", en: "Cupra Formentor VZ side profile and paint protection" }],
  ["g-22.jpg", "polishing", 768, 1024, { sr: "Cupra Formentor VZ zadnji kraj u studiju", en: "Cupra Formentor VZ rear view in the studio" }],
  ["g-23.jpg", "exterior", 768, 1024, { sr: "Cupra Formentor VZ i Opel Corsa OPC ispred studija", en: "Cupra Formentor VZ and Opel Corsa OPC outside the studio" }],
  ["g-24.jpg", "interior", 1024, 1024, { sr: "BMW zadnja kožna sedišta posle nege kože", en: "BMW rear leather seats after leather conditioning" }],
  ["g-25.jpg", "interior", 1024, 1024, { sr: "Mat finiš crne kože sa crvenim šavom", en: "Matte black leather finish with red piping" }],
  ["g-26.jpg", "polishing", 1024, 1024, { sr: "Retrovizor i BGD Cars Detailing logo u studiju", en: "Wing mirror and BGD Cars Detailing wall sign in studio" }],
  ["g-27.jpg", "interior", 1024, 1023, { sr: "BMW kokpit i centralna konzola posle detailinga", en: "BMW cockpit and center console after detailing" }],
  ["g-28.jpg", "interior", 1024, 1023, { sr: "Očišćen tapacirung vrata i ambijentalno svetlo", en: "Detailed leather door card and ambient lighting" }],
  ["g-29.jpg", "interior", 1024, 1024, { sr: "BMW volan, instrument tabla i menjač", en: "BMW steering wheel, cluster and gear selector" }],
  ["g-30.jpg", "interior", 1024, 1024, { sr: "Dubinski očišćena i zaštićena kožna klupa", en: "Deep-cleaned and conditioned leather seat cushion" }],
  ["g-31.jpg", "interior", 1024, 1024, { sr: "Detailing ventilacije i kokpita", en: "Air vent and cockpit detailing" }],
  ["g-32.jpg", "polishing", 1024, 682, { sr: "Žuti Porsche Boxster ispred BGD Cars Detailing studija", en: "Yellow Porsche Boxster outside BGD Cars Detailing studio" }],
  ["g-33.jpg", "ceramic", 1024, 1024, { sr: "Crni Porsche Cayenne posle detailinga i zaštite", en: "Black Porsche Cayenne after detailing and coating" }],
  ["g-34.jpg", "wheels", 1024, 1024, { sr: "Očišćena Porsche felna i crvena kočiona čeljust", en: "Cleaned Porsche wheel and red brake caliper" }],
  ["g-35.jpg", "interior", 1024, 1024, { sr: "Porsche Cayenne kožna sedišta posle dubinskog pranja", en: "Porsche Cayenne leather seats after deep cleaning" }],
  ["g-36.jpg", "polishing", 886, 894, { sr: "BGD Cars Detailing tim i klijent sa sveže završenim crnim branikom", en: "BGD Cars Detailing team and client with freshly finished black bumper" }],
  ["g-37.jpg", "wheels", 766, 962, { sr: "Sveže ofarbana plava kočiona čeljust na disku", en: "Freshly painted glossy blue brake caliper" }],
  ["g-38.jpg", "wheels", 828, 1086, { sr: "Opel felna i ofarbana plava kočiona čeljust posle detailinga", en: "Opel alloy wheel and painted blue brake caliper after detailing" }],
  ["g-39.jpg", "ceramic", 828, 1026, { sr: "Crni Audi sa BGD Cars nalepnicom u studiju", en: "Black Audi with BGD Cars sticker inside the studio" }],
  ["g-40.jpg", "wheels", 900, 1600, { sr: "VW felna pre i posle dubinskog pranja", en: "VW alloy wheel before and after deep cleaning" }],
  ["g-41.jpg", "wheels", 900, 1600, { sr: "Audi felna pre i posle uklanjanja kočione prašine", en: "Audi alloy wheel before and after brake dust removal" }],
  ["g-42.jpg", "polishing", 900, 1600, { sr: "Žuti Porsche Boxster pored BGD Cars Detailing logotipa u studiju", en: "Yellow Porsche Boxster next to BGD Cars Detailing wall sign" }],
  ["g-43.jpg", "polishing", 900, 1600, { sr: "Žuti Porsche Boxster zadnji kraj pre i posle detailinga", en: "Yellow Porsche Boxster rear before and after detailing" }],
  ["g-44.jpg", "polishing", 900, 1600, { sr: "Žuti Porsche Boxster prednji kraj pre i posle detailinga", en: "Yellow Porsche Boxster front before and after detailing" }],
  ["g-45.jpg", "exterior", 900, 1600, { sr: "Mat crni Mercedes GLE Coupe pre i posle detailinga", en: "Matte black Mercedes GLE Coupe before and after detailing" }],
  ["g-46.jpg", "exterior", 900, 1600, { sr: "Mat crni Mercedes GLE Coupe prednja maska posle tretmana", en: "Matte black Mercedes GLE Coupe front grille after detailing" }],
  ["g-47.jpg", "ceramic", 900, 1600, { sr: "Tamnoplavi BMW serije 3 G20 posle poliranja i zaštite", en: "Dark blue BMW 3 Series G20 after polishing and coating" }],
  ["g-48.jpg", "headlights", 688, 802, { sr: "Far posle polimerizacije — kristalno čist rezultat", en: "Headlight after vapor restoration — crystal clear finish" }],
  ["g-49.jpg", "headlights", 688, 978, { sr: "Polimerizacija farova pre i posle — odsjaj heksagonalnih lampi", en: "Headlight restoration before and after — hexagonal light reflection" }],
  ["g-50.jpg", "headlights", 688, 978, { sr: "Poliranje i zaštita tamnog fara pre i posle", en: "Dark headlight polishing and protection before and after" }],
  ["g-51.jpg", "headlights", 688, 978, { sr: "Uklanjanje žutila sa fara pre i posle u studiju", en: "Yellowed headlight restoration before and after in the studio" }],
  ["g-52.jpg", "headlights", 688, 978, { sr: "Restauracija zamućenog fara pre i posle", en: "Cloudy headlight restoration before and after" }],
  ["g-53.jpg", "headlights", 688, 984, { sr: "Detalj uklanjanja ispucalog laka sa fara pre i posle", en: "Close-up of peeling headlight clear coat removed" }],
  ["g-54.jpg", "headlights", 688, 984, { sr: "VW Golf 6 GTI far pre i posle polimerizacije u studiju", en: "VW Golf 6 GTI headlight before and after restoration in studio" }],
  ["g-55.jpg", "headlights", 688, 984, { sr: "Audi far pre i posle poliranja i polimerizacije", en: "Audi headlight before and after polishing and restoration" }],
  ["g-56.jpg", "wheels", 688, 984, { sr: "Kočiona čeljust pre i posle farbanja u crvenu boju", en: "Brake caliper before and after glossy red painting" }],
  ["g-57.jpg", "wheels", 688, 984, { sr: "BMW kočiona čeljust i felna pre i posle detailinga i farbanja", en: "BMW brake caliper and M wheel before and after painting" }],
  ["g-58.jpg", "polishing", 688, 984, { sr: "Uklanjanje ogrebotine sa prednjeg branika pre i posle", en: "Front bumper scuff removal before and after polishing" }],
  ["g-59.jpg", "interior", 688, 984, { sr: "Gepek pre i posle dubinskog pranja i usisavanja", en: "Trunk before and after deep vacuuming and cleaning" }],
  ["g-60.jpg", "interior", 688, 984, { sr: "Instrument tabla i volan pre i posle detaljnog čišćenja", en: "Digital cockpit and steering column before and after detailing" }],
  ["g-61.jpg", "interior", 688, 984, { sr: "Suvozačevo sedište pre i posle dubinskog pranja", en: "Passenger cloth seat before and after deep cleaning" }],
  ["g-62.jpg", "interior", 688, 984, { sr: "Vozačevo sedište pre i posle dubinskog pranja", en: "Driver cloth seat before and after deep cleaning" }],
  ["g-63.jpg", "interior", 688, 984, { sr: "Centralna konzola, menjač i patosnice pre i posle detailinga", en: "Center console, shifter and floor mats before and after detailing" }],
  ["g-64.jpg", "interior", 688, 984, { sr: "Prtljažnik terenca pre i posle kompletnog dubinskog pranja", en: "SUV cargo area before and after full deep restoration" }],
  ["g-65.jpg", "interior", 688, 984, { sr: "Mitsubishi Pajero vozačevo sedište i kokpit pre i posle dubinskog pranja", en: "Mitsubishi Pajero driver seat and cockpit before and after deep cleaning" }],
  ["g-66.jpg", "interior", 688, 984, { sr: "Mitsubishi Pajero zadnja kožna klupa pre i posle dubinskog čišćenja", en: "Mitsubishi Pajero rear leather bench before and after deep cleaning" }],
  ["g-67.jpg", "interior", 688, 984, { sr: "Mitsubishi Pajero suvozačev deo pre i posle kompletnog sređivanja", en: "Mitsubishi Pajero passenger side before and after full interior detail" }],
  ["g-68.jpg", "interior", 688, 984, { sr: "Tapacirung vrata terenca pre i posle čišćenja u studiju", en: "SUV door panel before and after cleaning in the studio" }],
  ["g-69.jpg", "interior", 688, 984, { sr: "Volvo gumena patosnica i prag pre i posle dubinskog pranja", en: "Volvo rubber floor mat and door sill before and after deep cleaning" }],
  ["g-70.jpg", "interior", 688, 784, { sr: "Mercedes AMG karbon volan posle detailinga u studiju", en: "Mercedes AMG carbon steering wheel after studio detailing" }],
  ["g-71.jpg", "interior", 688, 984, { sr: "Mercedes AMG enterijer, koža i tepisi posle dubinskog pranja", en: "Mercedes AMG interior, leather and carpets after deep cleaning" }],
  ["g-72.jpg", "polishing", 900, 1600, { sr: "Beli VW Golf 8 GTI zadnji kraj pre i posle detailinga", en: "White VW Golf 8 GTI rear before and after detailing" }],
  ["g-73.jpg", "wheels", 900, 1600, { sr: "Kočiona čeljust i disk pre i posle farbanja u plavu boju", en: "Brake caliper and rotor before and after glossy blue painting" }],
  ["g-74.jpg", "interior", 900, 1600, { sr: "Fiat 500 svetlo sedište 50/50 pre i posle dubinskog pranja", en: "Fiat 500 cream seat 50/50 before and after deep cleaning" }],
];

export const gallery: GalleryItem[] = raw.map(([file, category, width, height, alt]) => ({
  src: `/gallery/${file}`,
  category,
  width,
  height,
  alt: { sr: `${alt.sr} — ${catLabel[category].sr}`, en: `${alt.en} — ${catLabel[category].en}` },
  duration: categoryDefaults[category].duration,
  packageLabel: categoryDefaults[category].packageLabel,
}));
