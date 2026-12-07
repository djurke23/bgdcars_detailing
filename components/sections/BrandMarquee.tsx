import Image from "next/image";
import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { brands, type Brand } from "@/data/brands";

/** Tamne brend boje bi nestale na crnoj pozadini — za njih na hover koristimo belu. */
function hoverColor(hex?: string) {
  if (!hex) return "#ffffff";
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum < 0.28 ? "#ffffff" : `#${hex}`;
}

function BrandLogo({ brand }: { brand: Brand }) {
  return (
    <span
      title={brand.name}
      style={{ "--brand": hoverColor(brand.hex) } as CSSProperties}
      className="flex h-16 items-center px-8 text-neutral-600 transition-colors duration-300 hover:text-[var(--brand)] sm:px-11"
    >
      {brand.logo ? (
        <Image src={brand.logo} alt={brand.name} width={96} height={40} className="h-9 w-auto opacity-50 grayscale transition hover:opacity-100 hover:grayscale-0" />
      ) : (
        <svg viewBox="0 0 24 24" className="h-9 w-auto" fill="currentColor" role="img" aria-label={brand.name}>
          <path d={brand.path} />
        </svg>
      )}
    </span>
  );
}

export function BrandMarquee() {
  const t = useTranslations("home.brands");
  return (
    <section id="brands" aria-label={t("label")} className="relative border-y border-line bg-ink-2 py-8">
      <p className="mb-5 text-center text-[0.7rem] font-semibold tracking-[0.3em] text-neutral-400 uppercase">{t("label")}</p>
      <div className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="animate-marquee flex w-max group-hover:[animation-play-state:paused]">
          <ul className="flex shrink-0">
            {brands.map((b) => (
              <li key={b.name}>
                <BrandLogo brand={b} />
              </li>
            ))}
          </ul>
          <ul className="flex shrink-0" aria-hidden="true">
            {brands.map((b) => (
              <li key={b.name}>
                <BrandLogo brand={b} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
