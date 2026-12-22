import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

type Crumb = { label: string; to?: string };

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="border-b border-navy-900/[0.07] bg-white">
      <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-1 px-5 py-3 text-sm">
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-1">
            {index > 0 && <ChevronRight size={14} className="mx-1 text-muted" aria-hidden="true" />}
            {item.to ? (
              <Link to={item.to} className="font-semibold text-navy-900/65 hover:text-navy-900">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-semibold text-navy-900">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
