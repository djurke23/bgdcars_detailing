import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "shine inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-wide uppercase transition-colors duration-300 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-accent text-white shadow-[0_10px_40px_-10px_rgba(225,6,0,0.7)] hover:bg-accent-hover",
  outline: "border border-white/25 text-white hover:border-white hover:bg-white/5",
  ghost: "text-neutral-300 hover:text-white",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-10 px-5 text-xs",
  md: "h-12 px-7 text-sm",
  lg: "h-14 px-9 text-sm",
};

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}
