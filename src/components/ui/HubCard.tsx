import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

type Props = {
  title: string;
  text: string;
  to: string;
  icon: LucideIcon;
  tint?: string;
};

export default function HubCard({ title, text, to, icon: Icon, tint = "bg-brand-50 text-brand-600" }: Props) {
  return (
    <Link
      to={to}
      className="group rounded-card bg-white p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-pop"
    >
      <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${tint}`}>
        <Icon size={24} />
      </span>
      <h2 className="mt-5 text-2xl font-semibold">{title}</h2>
      <p className="mt-2 leading-relaxed text-muted">{text}</p>
      <span className="mt-5 inline-flex items-center gap-2 font-display font-semibold text-navy-900">
        Explore
        <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
