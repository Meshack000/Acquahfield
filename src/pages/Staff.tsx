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
    <article className="group flex min-h-32 items-center gap-4 rounded-2xl border border-navy-900/[0.06] bg-white p-3 shadow-soft transition duration-200 hover:-translate-y-1 hover:shadow-pop">
      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-brand-50 sm:h-24 sm:w-24">
        {member.image ? (
          <img
            src={member.image}
            alt={`${member.name}, ${member.role}`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-brand-500">
            <Users size={30} />
          </div>
        )}
      </div>
      <div className="min-w-0 py-2">
        <p className="font-display text-[11px] font-bold uppercase tracking-[0.13em] text-brand-600">
          {member.role}
        </p>
        <h3 className="mt-1 break-words text-lg font-semibold leading-snug text-navy-900">
          {member.name}
        </h3>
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
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-12 sm:gap-12 sm:py-16 lg:grid-cols-[240px_1fr]">
          <div className="relative mx-auto w-full max-w-[190px] sm:max-w-[220px]">
            <div
              aria-hidden="true"
              className="absolute -left-2 -top-2 h-full w-full rounded-2xl bg-bubblegum/15"
            />
            <img
              src={headmaster.image}
              alt={`${headmaster.name}, ${headmaster.role}`}
              decoding="async"
              className="relative aspect-[4/5] w-full rounded-2xl object-cover shadow-pop"
            />
            <span className="absolute -bottom-3 right-2 rounded-full bg-white px-3 py-1.5 font-display text-xs font-semibold text-navy-900 shadow-soft">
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
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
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
        <div className="mx-auto max-w-2xl text-center">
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

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
