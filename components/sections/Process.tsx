import { CalendarCheck, Camera, Gauge, KeyRound, ScanSearch, ShieldCheck, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  { key: "s1", Icon: CalendarCheck },
  { key: "s2", Icon: ScanSearch },
  { key: "s3", Icon: Sparkles },
  { key: "s4", Icon: KeyRound },
] as const;

const standards = [
  { key: "std1", Icon: Gauge },
  { key: "std2", Icon: Camera },
  { key: "std3", Icon: ShieldCheck },
] as const;

export function Process() {
  const t = useTranslations("home.process");
  return (
    <Section tone="raised" aria-labelledby="process-title">
      <SectionHeading id="process-title" eyebrow={t("eyebrow")} title={t("title")} />
      <div className="relative mt-14">
        <div aria-hidden="true" className="glow-line absolute top-[2.75rem] right-[12%] left-[12%] hidden h-px opacity-40 lg:block" />
        <ol className="relative grid gap-3 sm:gap-5 md:grid-cols-2 lg:grid-cols-4">
        {steps.map(({ key, Icon }, i) => (
          <Reveal as="li" key={key} delay={i * 0.1} className="relative flex gap-4 rounded-3xl border border-line bg-ink p-5 md:block md:p-7">
            <div className="flex items-start justify-between md:items-center">
              <span className="relative grid size-11 shrink-0 place-items-center rounded-full border border-accent/40 md:size-14 bg-ink text-accent-text">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <span aria-hidden="true" className="font-display hidden text-6xl leading-none md:block text-white/[0.07]">
                0{i + 1}
              </span>
            </div>
            <div>
              <h3 className="text-2xl md:mt-6 md:text-3xl">{t(`${key}Title`)}</h3>
              <p className="mt-1 text-sm leading-relaxed text-neutral-400 md:mt-3">{t(`${key}Text`)}</p>
            </div>
          </Reveal>
        ))}
        </ol>
      </div>

      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {standards.map(({ key, Icon }) => (
          <li key={key} className="flex items-start gap-3.5 rounded-2xl border border-line bg-ink px-5 py-4">
            <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent-text" />
            <div>
              <p className="text-sm font-semibold text-white">{t(`${key}Title`)}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-neutral-400">{t(`${key}Text`)}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
