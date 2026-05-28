import {
  BadgeCheck,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  GraduationCap,
  HeartHandshake,
  IdCard,
  KeyRound,
  Landmark,
  Map,
  Medal,
  Route,
  Scale,
  Search,
  ShieldCheck,
  Star
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = {
  book: BookOpen,
  briefcase: BriefcaseBusiness,
  building: Building2,
  check: CheckCircle2,
  clipboard: ClipboardCheck,
  file: FileText,
  graduation: GraduationCap,
  heart: HeartHandshake,
  id: IdCard,
  key: KeyRound,
  landmark: Landmark,
  map: Map,
  medal: Medal,
  route: Route,
  scale: Scale,
  search: Search,
  shield: ShieldCheck,
  star: Star,
  badge: BadgeCheck
};

type IconProps = {
  name: string;
  className?: string;
};

export function Icon({ name, className = "h-5 w-5" }: IconProps) {
  const Component = icons[name] ?? BadgeCheck;
  return <Component aria-hidden="true" className={className} strokeWidth={1.8} />;
}
