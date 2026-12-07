import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./Container";

type Props = ComponentPropsWithoutRef<"section"> & { containerClassName?: string; tone?: "base" | "raised" };

export function Section({ className, containerClassName, tone = "base", children, ...props }: Props) {
  return (
    <section className={cn("py-20 sm:py-28", tone === "raised" && "bg-ink-2", className)} {...props}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
