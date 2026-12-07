import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Spaja Tailwind klase — kasnije klase pobeđuju (npr. "hidden" preko "inline-flex"). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
