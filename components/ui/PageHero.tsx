import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "./Container";

type Props = {
  eyebrow: string;
  title: string;
  subtitle?: ReactNode;
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
};

/** Zaglavlje unutrašnjih stranica. */
export function PageHero({ eyebrow, title, subtitle, image, imageAlt = "", children }: Props) {
  return (
    <section className="relative isolate overflow-hidden pt-36 pb-16 sm:pt-44 sm:pb-24">
      {image && (
        <>
          <Image src={image} alt={imageAlt} fill priority fetchPriority="high" quality={60} sizes="100vw" className="-z-20 object-cover opacity-50" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/80 to-ink" />
        </>
      )}
      <div aria-hidden="true" className="absolute -top-40 right-0 -z-10 size-[36rem] rounded-full bg-accent/15 blur-[120px]" />
      <Container>
        <p className="animate-fade-up mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-accent-text uppercase">
          <span aria-hidden="true" className="h-px w-8 bg-accent" />
          {eyebrow}
        </p>
        <h1 className="animate-fade-up max-w-4xl text-5xl leading-[0.92] [animation-delay:80ms] sm:text-7xl lg:text-8xl">{title}</h1>
        {subtitle && (
          <p className="animate-fade-up mt-6 max-w-2xl text-base leading-relaxed text-neutral-400 [animation-delay:160ms] sm:text-lg">{subtitle}</p>
        )}
        {children && <div className="animate-fade-up mt-8 [animation-delay:240ms]">{children}</div>}
      </Container>
    </section>
  );
}
