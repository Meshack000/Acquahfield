import { Baby, Blocks, GraduationCap, School } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PageHeader from "@/components/ui/pageheader";
import Button from "@/components/ui/buttons";

type LevelProps = {
  name: string;
  ages: string;
  intro: string;
  highlights: string[];
};

function AcademicLevel({ name, ages, intro, highlights }: LevelProps) {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Academics", to: "/academics" }, { label: name }]} />
      <PageHeader eyebrow="Academics" title={name} text={intro} />
      <section className="mx-auto max-w-5xl px-5 py-20">
        <p className="font-display font-medium text-brand-600">{ages}</p>
        <h2 className="mt-2 text-3xl font-semibold">A purposeful learning journey</h2>
        <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {highlights.map((highlight) => (
            <div key={highlight} className="rounded-card bg-white p-5 shadow-soft font-semibold">
              {highlight}
            </div>
          ))}
        </div>
        <div className="mt-10">
          <Button to="/admissions" variant="accent">Ask about admissions</Button>
        </div>
      </section>
    </>
  );
}

export function CrechePage() {
  return <AcademicLevel name="Crèche" ages="Babies and toddlers" intro="A gentle, caring beginning where routines, play and sensory experiences help young children feel secure and ready to explore." highlights={["Caring daily routines", "Play and sensory learning", "Early language and music"]} />;
}

export function KgPage() {
  return <AcademicLevel name="Kindergarten" ages="KG 1 – KG 2" intro="Hands-on Montessori activities build early literacy, numeracy, creativity and social confidence through joyful play." highlights={["Phonics and early reading", "Numbers and shapes", "Creative arts and play"]} />;
}

export function PrimaryPage() {
  return <AcademicLevel name="Primary School" ages="Grade 1 – 7" intro="Strong foundations in literacy and numeracy grow through discovery, projects, ICT and opportunities for pupils to lead and collaborate." highlights={["Core subjects and projects", "Science and discovery", "ICT and research"]} />;
}

export function JhsPage() {
  return <AcademicLevel name="Junior High School" ages="Junior High programme" intro="Our Junior High pathway information is available through the admissions team. Please contact the school to confirm current JHS provision and placement options." highlights={["Programme guidance", "Transition support", "Admissions advice"]} />;
}

export const academicPageIcons = { creche: Baby, kg: Blocks, primary: School, jhs: GraduationCap };
