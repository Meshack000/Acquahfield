import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ArrowRight,
  Baby,
  BadgeCheck,
  Blocks,
  BookOpen,
  Bot,
  Calculator,
  CalendarDays,
  Camera,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Code2,
  GraduationCap,
  Heart,
  Landmark,
  MapPin,
  Menu,
  MessageSquare,
  Newspaper,
  Phone,
  Sparkles,
  Target,
  Trophy,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { navLinks, school, type NavItem } from "@/data/site";
import schoolLogo from "@/assets/images/logo-transparent.webp";
import youtubeIcon from "@/assets/images/social-youtube.png";
import instagramIcon from "@/assets/images/social-instagram.png";

const iconRules: [RegExp, LucideIcon][] = [
  [/our story/i, BookOpen],
  [/mission/i, Target],
  [/values/i, Heart],
  [/awards/i, Trophy],
  [/certification/i, BadgeCheck],
  [/graduation/i, GraduationCap],
  [/gallery/i, Camera],
  [/staff/i, Users],
  [/creche/i, Baby],
  [/kindergarten/i, Blocks],
  [/lower primary/i, BookOpen],
  [/upper primary/i, GraduationCap],
  [/programmes/i, Sparkles],
  [/ges/i, Landmark],
  [/abacus/i, Calculator],
  [/coding/i, Code2],
  [/robotics/i, Bot],
  [/apply/i, ClipboardCheck],
  [/enquiry/i, MessageSquare],
  [/latest news/i, Newspaper],
  [/events/i, CalendarDays],
];

function iconFor(label: string): LucideIcon {
  return iconRules.find(([pattern]) => pattern.test(label))?.[1] ?? ChevronRight;
}

const navBase =
  "group/nav relative flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 font-display text-[12.5px] font-medium transition-colors duration-200 xl:px-3 xl:text-[13px]";
const navIdle = "text-navy-900/65 hover:text-navy-900";
const navActive = "font-semibold text-navy-900";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  // Close everything whenever the route changes.
  useEffect(() => {
    setOpen(false);
    setExpanded(null);
    setOpenMenu(null);
  }, [pathname]);

  // Shrink/collapse the header once the page scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the mobile panel and any open dropdown.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (l: NavItem) =>
    l.to === "/"
      ? pathname === "/"
      : [l.to, ...(l.children?.map((c) => c.to.split("#")[0]) ?? [])].some(
          (path) => pathname === path || pathname.startsWith(`${path}/`),
        );

  const isMenuOpen = (label: string) => openMenu === label;

  return (
    <header className="sticky top-0 z-50">
      {/* UTILITY STRIP */}
      <div
        className={`hidden overflow-hidden bg-navy-950 text-brand-200 transition-[max-height] duration-300 ease-out lg:block ${
          scrolled ? "max-h-0" : "max-h-9"
        }`}
      >
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-6 px-5 text-[11.5px] font-semibold">
          <div className="flex min-w-0 items-center gap-5">
            <a
              href={school.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-w-0 items-center gap-1.5 transition-colors hover:text-white"
            >
              <MapPin size={13} className="shrink-0 text-sunshine" />
              <span className="truncate">{school.location}</span>
            </a>
            <span aria-hidden="true" className="h-3 w-px bg-white/20" />
            <a
              href={`tel:${school.phoneHref}`}
              className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-white"
            >
              <Phone size={12} className="text-mint" />
              {school.phone}
            </a>
          </div>

          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-brand-200/85">
              <Sparkles size={12} className="text-sunshine" />
              {school.tagline}
            </span>
            <span aria-hidden="true" className="h-3 w-px bg-white/20" />
            <div className="flex items-center gap-1.5">
              <a
                href={school.socials.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="Acquahfield Montessori on YouTube"
                className="inline-flex h-6 w-6 items-center justify-center rounded-full transition-opacity hover:opacity-80"
              >
                <img src={youtubeIcon} alt="" aria-hidden="true" decoding="async" className="h-3.5 w-3.5" />
              </a>
              <a
                href={school.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Acquahfield Montessori on Instagram"
                className="inline-flex h-6 w-6 items-center justify-center rounded-full transition-opacity hover:opacity-80"
              >
                <img src={instagramIcon} alt="" aria-hidden="true" decoding="async" className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN BAR */}
      <div
        className={`border-b border-navy-900/[0.07] backdrop-blur-xl transition-[background-color,box-shadow] duration-300 ${
          scrolled
            ? "bg-white/95 shadow-[0_18px_35px_-30px_rgba(7,21,64,0.6)]"
            : "bg-cream/95"
        } ${open ? "shadow-[0_18px_35px_-30px_rgba(7,21,64,0.6)]" : ""}`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 transition-[height] duration-300 sm:px-5 ${
            scrolled ? "h-16 lg:h-[4.25rem]" : "h-16 lg:h-[4.75rem]"
          }`}
        >
          <Link
            to="/"
            aria-label={`${school.name} home`}
            className="group flex shrink-0 items-center gap-2.5"
          >
            <img
              src={schoolLogo}
              alt={`${school.name} crest`}
              decoding="async"
              className={`h-10 w-10 shrink-0 object-contain transition-transform duration-300 sm:h-11 sm:w-11 ${
                scrolled ? "scale-95" : ""
              }`}
            />
            <span className="flex flex-col">
              <span className="font-display text-lg font-semibold leading-none tracking-tight text-navy-900 sm:text-xl">
                {school.short}
                <span className="text-bubblegum">.</span>
              </span>
              <span className="mt-1 text-[9.5px] font-extrabold uppercase leading-none tracking-[0.28em] text-muted sm:text-[10px]">
                Montessori School
              </span>
            </span>
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden items-center gap-0 lg:flex" aria-label="Main">
            {navLinks.map((l) => {
              const active = isActive(l);

              if (!l.children) {
                return (
                  <NavLink
                    key={l.label}
                    to={l.to}
                    className={`${navBase} ${active ? navActive : navIdle}`}
                  >
                    {l.label}
                  </NavLink>
                );
              }

              const menuOpen = isMenuOpen(l.label);
              const multiColumn = l.children.length > 5;

              return (
                <div
                  key={l.label}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(l.label)}
                  onMouseLeave={() =>
                    setOpenMenu((current) => (current === l.label ? null : current))
                  }
                  onFocus={() => setOpenMenu(l.label)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                      setOpenMenu((current) => (current === l.label ? null : current));
                    }
                  }}
                >
                  <NavLink
                    to={l.to}
                    aria-haspopup="true"
                    aria-expanded={menuOpen}
                    onClick={() => setOpenMenu(null)}
                    className={`${navBase} ${active ? navActive : navIdle}`}
                  >
                    {l.label}
                    <ChevronDown
                      size={14}
                      strokeWidth={2.5}
                      className={`transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${menuOpen ? "rotate-180" : ""}`}
                    />
                  </NavLink>

                  {/* DROPDOWN */}
                  <div
                    className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-5"
                    inert={!menuOpen}
                  >
                    <div
                      className={`relative origin-top overflow-hidden bg-white shadow-pop will-change-[opacity,translate,scale] transition-[opacity,translate,scale] ${
                        multiColumn ? "w-[34rem]" : "w-72"
                      } ${
                        menuOpen
                          ? "pointer-events-auto translate-y-0 scale-100 opacity-100 duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                          : "pointer-events-none -translate-y-2 scale-[0.97] opacity-0 duration-150 ease-[cubic-bezier(0.4,0,1,1)]"
                      }`}
                    >
                      <ul
                        className={`grid gap-0.5 p-2 ${
                          multiColumn ? "grid-cols-2" : "grid-cols-1"
                        }`}
                      >
                        {l.children.map((c, index) => {
                          const Icon = iconFor(c.label);
                          return (
                            <li
                              key={c.label}
                              style={{ transitionDelay: menuOpen ? `${60 + index * 14}ms` : "0ms" }}
                              className={`transition-[opacity,translate] duration-200 ease-out ${
                                menuOpen ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
                              }`}
                            >
                              <Link
                                to={c.to}
                                onClick={() => setOpenMenu(null)}
                                className="group/item flex items-center gap-2.5 px-2.5 py-2"
                              >
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-navy-900/[0.05] text-navy-900 transition-transform duration-200 group-hover/item:scale-105">
                                  <Icon size={15} strokeWidth={2.2} />
                                </span>
                                <span className="text-[13px] font-semibold leading-snug text-navy-900/75 transition-colors group-hover/item:text-navy-900">
                                  {c.label}
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/admissions"
              className="group ml-1 hidden items-center gap-2 whitespace-nowrap px-1 py-2 font-display text-sm font-semibold text-navy-900 transition-colors hover:text-brand-600 lg:inline-flex"
            >
              Enrol now
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy-900/10 bg-white text-navy-900 transition hover:bg-brand-50 lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE PANEL */}
      <div
        className={`grid bg-cream transition-[grid-template-rows,opacity] duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            inert={!open}
            className="max-h-[calc(100svh-5rem)] overflow-y-auto border-t border-navy-900/[0.06] px-4 pb-6 pt-3"
          >
            <ul className="space-y-0.5">
              {navLinks.map((l) => {
                const active = isActive(l);

                if (!l.children) {
                  return (
                    <li key={l.label}>
                      <Link
                        to={l.to}
                        onClick={() => setOpen(false)}
                        className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-colors ${
                          active
                            ? "font-semibold text-navy-900"
                            : "text-navy-900/70 hover:text-navy-900"
                        }`}
                      >
                        <span className="font-display text-[15px] font-medium">{l.label}</span>
                        <ChevronRight size={16} className="text-muted" />
                      </Link>
                    </li>
                  );
                }

                const isExpanded = expanded === l.label;

                return (
                  <li key={l.label}>
                    <button
                      type="button"
                      onClick={() => setExpanded(isExpanded ? null : l.label)}
                      aria-expanded={isExpanded}
                      className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition-colors ${
                        active
                          ? "font-semibold text-navy-900"
                          : "text-navy-900/70 hover:text-navy-900"
                      }`}
                    >
                      <span className="font-display text-[15px] font-medium">{l.label}</span>
                      <ChevronDown
                        size={17}
                        className={`text-muted transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows] duration-[360ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <ul className="ml-6 mt-1 space-y-0.5 border-l-2 border-dashed border-navy-900/10 py-1 pl-3">
                          {l.children.map((c) => {
                            const Icon = iconFor(c.label);
                            return (
                              <li key={c.label}>
                                <Link
                                  to={c.to}
                                  onClick={() => setOpen(false)}
                                  className="flex items-center gap-2.5 rounded-xl px-2 py-2 text-sm font-semibold text-navy-900/70 transition-colors hover:text-navy-900"
                                >
                                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-navy-900/[0.05] text-navy-900">
                                    <Icon size={12} strokeWidth={2.2} />
                                  </span>
                                  {c.label}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 rounded-3xl bg-navy-900 p-5 text-white">
              <p className="font-display text-lg font-medium">Come and see us</p>
              <p className="mt-1 text-sm leading-relaxed text-brand-200">
                Start your child’s application today.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-6">
                <Link
                  to="/admissions"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-1.5 py-2 font-display text-sm font-medium text-sunshine transition-colors hover:text-white"
                >
                  Enrol now
                  <ArrowRight size={15} />
                </Link>
                <a
                  href={`tel:${school.phoneHref}`}
                  className="inline-flex items-center gap-1.5 py-2 font-display text-sm font-medium text-white/85 transition-colors hover:text-white"
                >
                  <Phone size={14} />
                  Call us
                </a>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2 px-1 text-[13px] font-semibold text-muted sm:flex-row sm:items-center sm:justify-between">
              <a
                href={school.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-navy-900"
              >
                <MapPin size={14} className="text-navy-900/45" />
                {school.location}
              </a>
              <a
                href={`tel:${school.phoneHref}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-navy-900"
              >
                <Phone size={14} className="text-navy-900/45" />
                {school.phone}
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
