import { Baby, Blocks, GraduationCap, School } from "lucide-react";
import HubCard from "@/components/ui/HubCard";
import PageHeader from "@/components/ui/pageheader";

const levels = [
  { title: "Crèche", text: "A gentle, caring start for babies and toddlers.", to: "/academics/creche", icon: Baby, tint: "bg-bubblegum/15 text-bubblegum" },
  { title: "Kindergarten", text: "Play-based learning for confident early learners.", to: "/academics/kg", icon: Blocks, tint: "bg-tangerine/15 text-tangerine" },
  { title: "Primary School", text: "Strong foundations through discovery and projects.", to: "/academics/primary", icon: School, tint: "bg-mint/15 text-mint" },
  { title: "Junior High School", text: "Information about the school’s junior high pathway.", to: "/academics/jhs", icon: GraduationCap, tint: "bg-brand-500/10 text-brand-500" },
];

export default function Academics() {
  return (
    <>
      <PageHeader
        eyebrow="Academics"
        title="A clear learning journey"
        text="Explore the stages that support your child from their earliest school years."
      />
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-6 md:grid-cols-2">
          {levels.map((level) => <HubCard key={level.to} {...level} />)}
        </div>
      </section>
    </>
  );
}
