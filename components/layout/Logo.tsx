import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2 leading-none select-none sm:gap-2.5", className)}>
      <Image
        src="/images/brand/logo-mark.png"
        alt=""
        width={40}
        height={40}
        priority
        className="size-8 shrink-0 object-contain sm:size-10"
      />
      <span className="flex items-baseline gap-1.5 sm:gap-2">
        <span className="font-display text-[1.4rem] tracking-[0.05em] text-white sm:text-[1.7rem] sm:tracking-[0.06em]">
          BGD<span className="text-accent">CARS</span>
        </span>
        <span className="text-[0.55rem] font-semibold tracking-[0.2em] text-neutral-400 uppercase sm:text-[0.6rem] sm:tracking-[0.35em]">Detailing</span>
      </span>
    </span>
  );
}
