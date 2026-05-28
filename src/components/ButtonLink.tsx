import { ArrowRight, CalendarCheck } from "lucide-react";
import { Link } from "react-router-dom";

type ButtonLinkProps = {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "secondary" | "light";
  icon?: "arrow" | "calendar";
};

export function ButtonLink({ children, href, variant = "primary", icon = "arrow" }: ButtonLinkProps) {
  const Icon = icon === "calendar" ? CalendarCheck : ArrowRight;
  const variants = {
    primary: "bg-gold-500 text-navy-950 hover:bg-gold-400",
    secondary: "border border-steel-200 bg-white text-navy-900 hover:border-gold-500 hover:text-navy-950",
    light: "border border-white/25 bg-white/10 text-white hover:bg-white/20"
  };

  return (
    <Link
      className={`focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded px-5 py-3 text-sm font-bold transition ${variants[variant]}`}
      to={href}
    >
      {children}
      <Icon aria-hidden="true" className="h-4 w-4" />
    </Link>
  );
}
