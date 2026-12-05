import { Link } from "react-router-dom";
import { ArrowRight, Heart, Sparkles, Users } from "lucide-react";
import PageHeader from "@/components/ui/pageheader";
import {
  headmaster,
  grade7Teachers,
  grade56Teachers,
  primaryTeachers,
  type StaffMember,
} from "@/data/staff";

const teachingGroups = [
  {
    id: "grade-7",
    eyebrow: "Upper primary",
    title: "Grade 7 Teachers",
    description:
      "Preparing pupils for the transition to the next stage of their education.",
    members: grade7Teachers,
  },
  {
    id: "grade-5-6",
    eyebrow: "Upper primary",
    title: "Grade 5 & 6 Teachers",
    description:
      "Building critical thinking and leadership skills in upper primary.",
    members: grade56Teachers,
  },
  {
    id: "primary",
    eyebrow: "Foundational years",
    title: "Primary Teachers",
    description:
      "Foundational educators in creche, kindergarten, and grades 1–3.",
    members: primaryTeachers,
  },
];

function StaffCard({ member }: { member: StaffMember }) {
  return (
    <article className="group">
      <div className="relative overflow-hidden rounded-card bg-brand-50 shadow-soft ring-1 ring-navy-900/[0.04]">
        {member.image ? (
          <img
            src={member.image}
            alt={`${member.name}, ${member.role}`}
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex aspect-[4/5] w-full items-center justify-center bg-brand-50 text-brand-200">
            <Users size={56} />
          </div>
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
          <p className="font-display text-[11px] font-medium uppercase tracking-[0.16em] text-sunshine">
            {member.role}
          </p>
          <h3 className="mt-1.5 text-xl font-semibold leading-snug text-white">
            {member.name}
          </h3>
        </div>
      </div>
    </article>
  );
}

export default function Staff() {
  return (
    <>
      <PageHeader
        eyebrow="Staff"
        title="Our Staff"
        text="Meet the dedicated educators who make Acquahfield Montessori School thrive."
      />

      {/* HEADMASTER */}
      <section className="bg-brand-50/70">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -left-3 -top-3 h-full w-full rounded-[2.25rem] bg-bubblegum/15"
            />
            <img
              src={headmaster.image}
              alt={`${headmaster.name}, ${headmaster.role}`}
              decoding="async"
              className="relative aspect-[4/5] w-full rounded-[2rem] object-cover shadow-pop"
            />
            <span className="absolute -bottom-4 right-5 rounded-full bg-white px-4 py-2 font-display text-xs font-semibold text-navy-900 shadow-soft">
              Leadership
            </span>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-600">
              A word from our headmaster
            </p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
              A school built around every child
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              {headmaster.name} leads a team of educators who put each child’s curiosity at
              the centre of school life. From the first day in creche to the final year of
              primary, our teachers work closely with families to help every pupil feel known,
              challenged, and celebrated.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 font-display text-sm font-medium text-white transition hover:bg-navy-800"
              >
                Our story
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-display text-sm font-medium text-navy-900 shadow-soft transition hover:bg-cream"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-7xl px-5 pt-16 sm:pt-20">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-brand-600">
            <Sparkles size={15} className="text-bubblegum" />
            Our people
          </p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Educators who know every child by name
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Our teaching team brings warmth, expertise, and a genuine love of learning to
            every classroom. Get to know the people your child will spend their days with.
          </p>
        </div>
      </section>

      {/* TEACHING GROUPS */}
      {teachingGroups.map((group) => (
        <section
          key={group.id}
          id={group.id}
          className="mx-auto max-w-7xl scroll-mt-28 px-5 pt-12 sm:pt-16"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-navy-900/10 pb-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-bubblegum">
                {group.eyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">{group.title}</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted md:text-right">
              {group.description}
            </p>
          </div>

          <div className="mt-8 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {group.members.map((member) => (
              <StaffCard key={member.name} member={member} />
            ))}
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="mt-20 bg-navy-900 px-5 py-16 text-center text-white sm:py-20">
        <div className="mx-auto max-w-2xl">
          <p className="inline-flex items-center gap-2 font-display text-sm font-medium text-sunshine">
            <Heart size={15} />
            Join the Acquahfield family
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
            Come and meet the team
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-brand-200">
            The best way to understand our school is to visit us. We would love to show you
            around and introduce you to the people who make it special.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/admissions"
              className="inline-flex items-center gap-2 rounded-full bg-sunshine px-6 py-3 font-display text-sm font-medium text-navy-900 transition hover:brightness-105"
            >
              Enquire now
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 font-display text-sm font-medium text-white transition hover:bg-white/10"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
