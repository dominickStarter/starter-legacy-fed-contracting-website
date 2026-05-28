import type { CardContent } from "../content/siteContent";
import { Icon } from "./Icon";

type CardGridProps = {
  items: CardContent[];
  columns?: "three" | "four";
};

export function CardGrid({ items, columns = "three" }: CardGridProps) {
  const gridClass = columns === "four" ? "lg:grid-cols-4" : "lg:grid-cols-3";

  return (
    <div className={`grid gap-5 sm:grid-cols-2 ${gridClass}`}>
      {items.map((item) => (
        <article key={item.title} className="rounded-lg border border-steel-200 bg-white p-6 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded bg-gold-100 text-navy-900">
            <Icon name={item.icon} className="h-5 w-5" />
          </div>
          <h3 className="mt-5 text-lg font-bold text-navy-950">{item.title}</h3>
          <p className="mt-3 text-sm leading-6 text-steel-700">{item.description}</p>
        </article>
      ))}
    </div>
  );
}
