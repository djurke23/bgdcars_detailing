import type { Locale } from "@/i18n/routing";

/** Tekst preveden na oba jezika sajta. */
export type Localized<T = string> = Record<Locale, T>;

/** Izvlači vrednost za trenutni jezik. */
export function l<T>(value: Localized<T>, locale: Locale): T {
  return value[locale] ?? value.sr;
}

export type VehicleSize = "small" | "medium" | "large";
export const VEHICLE_SIZES: VehicleSize[] = ["small", "medium", "large"];

export type ImageAsset = {
  src: string;
  width: number;
  height: number;
  alt: Localized;
};
