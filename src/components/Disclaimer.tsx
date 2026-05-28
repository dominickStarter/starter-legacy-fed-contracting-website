import { AlertTriangle } from "lucide-react";
import { disclaimer } from "../content/siteContent";

type DisclaimerProps = {
  tone?: "dark" | "light";
};

export function Disclaimer({ tone = "light" }: DisclaimerProps) {
  const classes =
    tone === "dark"
      ? "border-white/15 bg-white/10 text-white/90"
      : "border-gold-100 bg-gold-100/70 text-navy-900";

  return (
    <div className={`rounded-lg border p-4 ${classes}`}>
      <div className="flex gap-3">
        <AlertTriangle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-gold-500" />
        <p className="text-sm leading-6">{disclaimer}</p>
      </div>
    </div>
  );
}
