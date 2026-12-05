import { Heart, Shield, Users, User } from "lucide-react";
import PageHeader from "@/components/ui/pageheader";
import { headmaster, grade7Teachers, grade56Teachers, primaryTeachers } from "@/data/staff";
import { headmasterImg, teacher1, teacher2, teacher3, teacher4, teacher5, teacher6 } from "@/lib/images";
import { school } from "@/data/site";
import Button from "@/components/ui/buttons";

export type StaffMember = {
  name: string;
  role: string;
  grade?: string;
};

export type StaffSection = {
  title: string;
  description: string;
  members: StaffMember[];
};

export const staffSections: StaffSection[] = [
  {
    title: "Headmaster",
    description: "Leadership guiding our school's vision and values.",
    members: [headmaster],
  },
  {
    title: "Grade 7 Teachers",
    description: "Preparing pupils for the transition to the next stage of their education.",
    members: grade7Teachers.map((t) => ({ name: t.name, role: t.role })),
  },
  {
    title: "Grade 5 & 6 Teachers",
    description: "Building critical thinking and leadership skills in upper primary.",
    members: grade56Teachers.map((t) => ({ name: t.name, role: t.role })),
  },
  {
    title: "Primary Teachers",
    description: "Foundational educators in creche, kindergarten, and grades 1–3.",
    members: primaryTeachers.map((t) => ({ name: t.name, role: t.role })),
  },
];

export default function Staff() {
  return (
    <>
      <PageHeader
        eyebrow="Staff"
        title="Our Team"
        text="Meet the dedicated educators who make Acquahfield Montessori School thrive."
      />

      <section className="mx-auto max-w-7xl px-5 py-24">
        {staffSections.map((section) => (
          <div
            key={section.title}
            className="mb-24 rounded-2xl bg-white shadow-soft overflow-hidden"
          >
            <div className="p-6 border-b border-brand-200/20">
              <h2 className="text-2xl font-semibold">{section.title}</h2>
              <p className="mt-2 text-muted">{section.description}</p>
            </div>

            <div className="p-6 space-y-4">
              {section.members.map((member) => (
                <div className="flex items-start gap-3">
                  {member.image && (
                    <img
                      src={member.image}
                      alt={member.name}
                      loading="lazy"
                      decoding="async"
                      className="h-16 w-16 rounded-full object-cover flex-shrink-0"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium">{member.name}</h3>
                    <p className="text-sm text-muted">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}