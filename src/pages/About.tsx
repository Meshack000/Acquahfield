import { Heart, History, Users } from "lucide-react";
import HubCard from "@/components/ui/HubCard";
import PageHeader from "@/components/ui/pageheader";

const sections = [
  { title: "Our History", text: "Learn about the story and community behind Acquahfield.", to: "/about/history", icon: History, tint: "bg-tangerine/15 text-tangerine" },
  { title: "Mission & Vision", text: "Discover the purpose and values that guide our school.", to: "/about/mission", icon: Heart, tint: "bg-bubblegum/15 text-bubblegum" },
  { title: "Leadership", text: "Meet the school leadership and teaching community.", to: "/about/leadership", icon: Users, tint: "bg-mint/15 text-mint" },
];

export default function About() {
  return (
    <>
      <PageHeader eyebrow="About us" title="The Acquahfield story" text="A caring Montessori school community where children feel known, valued and ready to discover." />
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {sections.map((section) => <HubCard key={section.to} {...section} />)}
        </div>
      </section>
    </>
  );
}
