import { Heart, Users, History, ClipboardList, Banknote, ClipboardCheck, Trophy, Shapes, Camera } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PageHeader from "@/components/ui/pageheader";
import Button from "@/components/ui/buttons";
import EnquiryForm from "@/components/ui/EnquiryForm";

type SubPageProps = {
  hub: string;
  hubLabel: string;
  title: string;
  intro: string;
  items?: { title: string; text: string }[];
};

function SubPage({ hub, hubLabel, title, intro, items }: SubPageProps) {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: hubLabel, to: hub }, { label: title }]} />
      <PageHeader eyebrow={hubLabel} title={title} text={intro} />
      <section className="mx-auto max-w-5xl px-5 py-20">
        {items ? (
          <div className="grid gap-6 md:grid-cols-2">
            {items.map((item) => (
              <div key={item.title} className="rounded-card bg-white p-7 shadow-soft">
                <h2 className="text-2xl font-semibold">{item.title}</h2>
                <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-lg leading-relaxed text-muted">{intro}</p>
        )}
      </section>
    </>
  );
}

export function MissionPage() {
  return (
    <SubPage
      hub="/about"
      hubLabel="About"
      title="Mission & Vision"
      intro="The purpose and hopes that guide life at Acquahfield Montessori School."
      items={[
        { title: "Our mission", text: "To give every child a joyful, high-quality education that builds knowledge, confidence and character." },
        { title: "Our vision", text: "Confident, curious young leaders who make a positive difference in Ghana and beyond." },
      ]}
    />
  );
}

export function LeadershipPage() {
  return (
    <SubPage
      hub="/about"
      hubLabel="About"
      title="Leadership"
      intro="Our school community is led by educators who value care, curiosity and strong partnership with families."
      items={[
        { title: "School leadership", text: "Please contact the school office for current leadership and administrative contacts." },
        { title: "Teaching team", text: "Our teachers support each child through attentive classroom practice and a welcoming school culture." },
      ]}
    />
  );
}

export function HistoryPage() {
  return (
    <SubPage
      hub="/about"
      hubLabel="About"
      title="Our History"
      intro="Acquahfield Montessori School is rooted in the belief that children learn best when they are happy, curious and supported."
      items={[
        { title: "Growing with purpose", text: "The school’s history and founding timeline can be confirmed by the school office for inclusion here." },
        { title: "Our community", text: "We welcome families in Kumasi and serve learners from Crèche through the primary grades." },
      ]}
    />
  );
}

export function RequirementsPage() {
  return (
    <SubPage
      hub="/admissions"
      hubLabel="Admissions"
      title="Requirements"
      intro="Please bring the following items with you when your admission enquiry progresses."
      items={[
        { title: "Child’s documents", text: "A copy of the child’s birth certificate and required passport-size photographs." },
        { title: "School records", text: "A previous school report, if applicable, and any relevant learning support information." },
        { title: "Family details", text: "Current parent or guardian contact details for school communication." },
      ]}
    />
  );
}

export function FeesPage() {
  return (
    <SubPage
      hub="/admissions"
      hubLabel="Admissions"
      title="Fees"
      intro="Please contact the admissions office for the current fee schedule and information about available payment arrangements."
      items={[
        { title: "Current fees", text: "Fees may vary by programme and academic year. Confirm the latest schedule with the school office." },
        { title: "Payment guidance", text: "The admissions team can explain accepted payment methods, instalment options and due dates." },
      ]}
    />
  );
}

export function ApplyPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Admissions", to: "/admissions" }, { label: "Apply" }]} />
      <PageHeader eyebrow="Admissions" title="Apply" text="Tell us a little about your child and the programme you are interested in." />
      <section id="apply" className="mx-auto max-w-3xl px-5 py-20">
        <div className="rounded-card bg-white p-8 shadow-pop md:p-12">
          <EnquiryForm formName="admissions-application" showLevel />
        </div>
      </section>
    </>
  );
}

export function SportsPage() {
  return (
    <SubPage
      hub="/campus-life"
      hubLabel="Campus Life"
      title="Sports"
      intro="Active play and teamwork help children build confidence, healthy habits and school spirit."
      items={[
        { title: "Movement and play", text: "Pupils take part in age-appropriate movement, games and physical activities." },
        { title: "Teamwork", text: "Sport offers opportunities to practise cooperation, resilience and respectful competition." },
      ]}
    />
  );
}

export function ClubsPage() {
  return (
    <SubPage
      hub="/campus-life"
      hubLabel="Campus Life"
      title="Clubs"
      intro="Clubs give pupils space to follow interests and learn with friends beyond the regular timetable."
      items={[
        { title: "Creative and academic clubs", text: "Programme availability varies; ask the school office about current club offerings." },
        { title: "STEAM enrichment", text: "Existing programmes include activities in coding, abacus and technology-led learning." },
      ]}
    />
  );
}

export const subPageIcons = { Heart, Users, History, ClipboardList, Banknote, ClipboardCheck, Trophy, Shapes, Camera };
