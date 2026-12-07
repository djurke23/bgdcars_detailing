import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
  id?: string;
};

export function SectionHeading({ eyebrow, title, subtitle, align = "left", as: Tag = "h2", className, id }: Props) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className={cn("mb-4 flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-accent-text uppercase", align === "center" && "justify-center")}>
          <span aria-hidden="true" className="h-px w-8 bg-accent" />
          {eyebrow}
        </p>
      )}
      <Tag id={id} className="text-4xl leading-[0.95] sm:text-5xl lg:text-6xl">
        {title}
      </Tag>
      {subtitle && <p className="mt-5 text-base leading-relaxed text-neutral-400 sm:text-lg">{subtitle}</p>}
    </div>
  );
}
