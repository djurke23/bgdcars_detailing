import {
  siAstonmartin,
  siAudi,
  siBentley,
  siBmw,
  siBugatti,
  siFerrari,
  siLamborghini,
  siMaserati,
  siMclaren,
  siPorsche,
  siRollsroyce,
  siSkoda,
  siTesla,
  siToyota,
  siVolkswagen,
  siVolvo,
} from "simple-icons";

export type Brand = {
  name: string;
  /** SVG path u 24×24 viewBox-u (iz paketa simple-icons ili sopstveni). */
  path?: string;
  /** Boja na hover (hex bez #). */
  hex?: string;
  /** Alternativa: sopstveni logo u /public/brands (SVG/PNG). Ima prednost nad `path`. */
  logo?: string;
};

// Mercedes-Benz nije u simple-icons — jednostavna zvezda u krugu.
const mercedesPath =
  "M12 .5A11.5 11.5 0 1 1 12 23.5A11.5 11.5 0 1 1 12 .5ZM12 1.6A10.4 10.4 0 1 0 12 22.4A10.4 10.4 0 1 0 12 1.6ZM12 1.7L13.65 11.05L20.92 17.15L12 13.9L3.08 17.15L10.35 11.05Z";

const fromIcon = (icon: { title: string; path: string; hex: string }): Brand => ({
  name: icon.title,
  path: icon.path,
  hex: icon.hex,
});

export const brands: Brand[] = [
  fromIcon(siAudi),
  fromIcon(siBmw),
  { name: "Mercedes-Benz", path: mercedesPath, hex: "C0C0C0" },
  fromIcon(siPorsche),
  fromIcon(siFerrari),
  fromIcon(siLamborghini),
  fromIcon(siBentley),
  fromIcon(siMaserati),
  fromIcon(siRollsroyce),
  fromIcon(siAstonmartin),
  fromIcon(siMclaren),
  fromIcon(siBugatti),
  fromIcon(siTesla),
  fromIcon(siVolkswagen),
  fromIcon(siToyota),
  fromIcon(siSkoda),
  fromIcon(siVolvo),
];
