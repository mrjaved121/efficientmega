import {
  Briefcase,
  Building2,
  Calculator,
  IdCard,
  Keyboard,
  Landmark,
  Languages,
  Receipt,
  Scale,
  ShieldCheck,
  Stamp,
  type LucideProps,
} from "lucide-react";
import type { ServiceIconName } from "@/data/services";

const icons = {
  building: Building2,
  briefcase: Briefcase,
  idCard: IdCard,
  landmark: Landmark,
  keyboard: Keyboard,
  languages: Languages,
  stamp: Stamp,
  receipt: Receipt,
  calculator: Calculator,
  scale: Scale,
  shield: ShieldCheck,
} satisfies Record<ServiceIconName, React.ComponentType<LucideProps>>;

export function ServiceIcon({ name, ...props }: { name: ServiceIconName } & LucideProps) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" {...props} />;
}
