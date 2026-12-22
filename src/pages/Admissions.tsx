import { Banknote, ClipboardCheck, ClipboardList } from "lucide-react";
import HubCard from "@/components/ui/HubCard";
import PageHeader from "@/components/ui/pageheader";

const sections = [
  { title: "Requirements", text: "See the documents and details to prepare for admission.", to: "/admissions/requirements", icon: ClipboardList, tint: "bg-brand-500/10 text-brand-500" },
  { title: "Fees", text: "Find out how to request the current fee schedule.", to: "/admissions/fees", icon: Banknote, tint: "bg-mint/15 text-mint" },
  { title: "Apply", text: "Send an admissions enquiry to the school team.", to: "/admissions/apply", icon: ClipboardCheck, tint: "bg-bubblegum/15 text-bubblegum" },
];

export default function Admissions() {
  return (
    <>
      <PageHeader eyebrow="Admissions" title="Join our family" text="Explore admission requirements, fees and the next steps for your child." />
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {sections.map((section) => <HubCard key={section.to} {...section} />)}
        </div>
      </section>
    </>
  );
}
