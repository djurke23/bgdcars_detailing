import { Armchair, Car, Droplets, Gem, Lightbulb, Shield, Sparkles, Wrench, type LucideProps } from "lucide-react";
import type { ServiceIconName } from "@/data/services";

const map = {
  ceramic: Gem,
  polish: Sparkles,
  wash: Droplets,
  exterior: Car,
  interior: Armchair,
  headlights: Lightbulb,
  engine: Wrench,
  ppf: Shield,
} satisfies Record<ServiceIconName, unknown>;

export function ServiceIcon({ name, ...props }: { name: ServiceIconName } & LucideProps) {
  const Icon = map[name];
  return <Icon aria-hidden="true" {...props} />;
}
