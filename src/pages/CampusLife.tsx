import { Camera, Shapes, Trophy } from "lucide-react";
import HubCard from "@/components/ui/HubCard";
import PageHeader from "@/components/ui/pageheader";

const sections = [
  { title: "Sports", text: "Movement, games and healthy teamwork.", to: "/campus-life/sports", icon: Trophy, tint: "bg-tangerine/15 text-tangerine" },
  { title: "Clubs", text: "Creative and academic interests beyond the classroom.", to: "/campus-life/clubs", icon: Shapes, tint: "bg-mint/15 text-mint" },
  { title: "Gallery", text: "A look at life and learning at Acquahfield.", to: "/campus-life/gallery", icon: Camera, tint: "bg-bubblegum/15 text-bubblegum" },
];

export default function CampusLife() {
  return (
    <>
      <PageHeader eyebrow="Campus Life" title="Learning beyond lessons" text="Explore the activities and experiences that make school life engaging." />
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {sections.map((section) => <HubCard key={section.to} {...section} />)}
        </div>
      </section>
    </>
  );
}
