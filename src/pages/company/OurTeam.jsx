import { useState, useMemo, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronRight,
  Users,
  BookOpen,
  ShieldCheck,
  MessageSquare,
  Laptop,
  Code2,
  Layers,
  Rocket,
  HeartHandshake,
  CheckCircle2,
} from "lucide-react";

import heroBg from "../../assets/contact-hero-bg.jpg";

/* -------------------------------------------------------------------------- */
/*                                  TEAM DATA                                 */
/* -------------------------------------------------------------------------- */

const leadership = [
  {
    name: "Ankit Sharma",
    role: "Founder & Tech Lead",
    exp: "8+ yrs exp",
    initials: "AS",
    avatarGrad: "from-blue-600 to-blue-700",
    bannerGrad: "from-blue-600/15 via-sky-500/10 to-[#F8FAFC]",
    bio: "Full-stack architect guiding product strategy, scalable MERN systems, and cloud foundations for startups and growing enterprises.",
    skills: ["System Design", "MERN Stack", "AWS"],
  },
  {
    name: "Meera Joshi",
    role: "Head of Engineering",
    exp: "7+ yrs exp",
    initials: "MJ",
    avatarGrad: "from-slate-800 to-slate-950",
    bannerGrad: "from-slate-800/12 via-blue-500/10 to-[#F8FAFC]",
    bio: "Leads backend reliability, API engineering, QA standards, and predictable two-week sprint delivery across client teams.",
    skills: ["Node.js", "PostgreSQL", "DevOps"],
  },
  {
    name: "Kabir Verma",
    role: "UI/UX Design Lead",
    exp: "6+ yrs exp",
    initials: "KV",
    avatarGrad: "from-sky-600 to-blue-600",
    bannerGrad: "from-sky-500/15 via-blue-400/10 to-[#F8FAFC]",
    bio: "Turns dense workflows into clean, accessible web and mobile interfaces backed by reusable Figma component systems.",
    skills: ["Figma", "Design Systems", "Prototyping"],
  },
];

const departments = [
  "All",
  "Engineering",
  "Mobile Apps",
  "UI/UX Design",
  "Cloud & AI",
  "Strategy & Ops",
];

const coreTeam = [
  {
    name: "Nidhi Rao",
    title: "Cloud & AI Lead",
    department: "Cloud & AI",
    initials: "NR",
    avatarBg: "bg-indigo-600",
    tileBg: "from-indigo-500/12 via-blue-400/8 to-[#F8FAFC]",
    skills: ["AWS", "Docker", "Python"],
    hasGithub: true,
  },
  {
    name: "Rohan Desai",
    title: "Senior Full-Stack Engineer",
    department: "Engineering",
    initials: "RD",
    avatarBg: "bg-blue-600",
    tileBg: "from-blue-500/12 via-sky-400/8 to-[#F8FAFC]",
    skills: ["React.js", "Node.js", "MongoDB"],
    hasGithub: true,
  },
  {
    name: "Priya Kapoor",
    title: "Frontend Specialist",
    department: "Engineering",
    initials: "PK",
    avatarBg: "bg-sky-600",
    tileBg: "from-sky-500/12 via-blue-400/8 to-[#F8FAFC]",
    skills: ["Next.js", "TypeScript", "Tailwind"],
    hasGithub: true,
  },
  {
    name: "Vikram Nair",
    title: "Mobile App Lead",
    department: "Mobile Apps",
    initials: "VN",
    avatarBg: "bg-slate-800",
    tileBg: "from-slate-600/12 via-blue-400/8 to-[#F8FAFC]",
    skills: ["React Native", "iOS", "Firebase"],
    hasGithub: true,
  },
  {
    name: "Sneha Patel",
    title: "Android & Flutter Engineer",
    department: "Mobile Apps",
    initials: "SP",
    avatarBg: "bg-emerald-600",
    tileBg: "from-emerald-500/12 via-teal-400/8 to-[#F8FAFC]",
    skills: ["Flutter", "Kotlin", "REST APIs"],
    hasGithub: true,
  },
  {
    name: "Arjun Malhotra",
    title: "Product Designer",
    department: "UI/UX Design",
    initials: "AM",
    avatarBg: "bg-cyan-700",
    tileBg: "from-cyan-500/12 via-sky-400/8 to-[#F8FAFC]",
    skills: ["Figma", "UX Research", "UI Kits"],
    hasGithub: false,
  },
  {
    name: "Tanvi Kulkarni",
    title: "AI & Data Engineer",
    department: "Cloud & AI",
    initials: "TK",
    avatarBg: "bg-violet-600",
    tileBg: "from-violet-500/12 via-indigo-400/8 to-[#F8FAFC]",
    skills: ["LangChain", "FastAPI", "RAG"],
    hasGithub: true,
  },
  {
    name: "Devika Menon",
    title: "Delivery & Ops Lead",
    department: "Strategy & Ops",
    initials: "DM",
    avatarBg: "bg-blue-700",
    tileBg: "from-blue-600/12 via-slate-400/8 to-[#F8FAFC]",
    skills: ["Agile", "Client Success", "QA"],
    hasGithub: false,
  },
];

const cultureValues = [
  {
    num: "01",
    tag: "Growth",
    icon: BookOpen,
    title: "Continuous Learning",
    desc: "We stay sharp with modern frameworks, cloud tooling, and practical AI workflows every single quarter.",
  },
  {
    num: "02",
    tag: "Craft",
    icon: ShieldCheck,
    title: "Ownership & Quality",
    desc: "Clean code reviews, thoughtful edge cases, and pride in every screen we ship to production.",
  },
  {
    num: "03",
    tag: "Teamwork",
    icon: MessageSquare,
    title: "Transparent Collaboration",
    desc: "Open daily communication, realistic estimates, and honest sprint demos with zero hidden surprises.",
  },
  {
    num: "04",
    tag: "Balance",
    icon: Laptop,
    title: "Remote-Friendly Flexibility",
    desc: "Outcome-focused schedules that respect deep work time and healthy long-term work-life balance.",
  },
];

const teamStats = [
  { target: 15, suffix: "+", label: "Tech Specialists", icon: Code2 },
  { target: 10, suffix: "+", label: "Domains Covered", icon: Layers },
  { target: 50, suffix: "+", label: "Products Shipped", icon: Rocket },
  { target: 100, suffix: "%", label: "Dedicated Support", icon: HeartHandshake },
];

const AnimatedCount = ({ target, suffix, triggerKey }) => {
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    if (triggerKey === 0) return undefined;
    let rafId;
    const duration = 1100;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, triggerKey]);

  return (
    <>
      {display}
      {suffix}
    </>
  );
};

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
    <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
  </svg>
);

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

/* -------------------------------------------------------------------------- */
/*                             OUR TEAM COMPONENT                             */
/* -------------------------------------------------------------------------- */

const OurTeam = () => {
  const [activeDept, setActiveDept] = useState("All");
  const [statsTrigger, setStatsTrigger] = useState(0);
  const statsRef = useRef(null);

  useEffect(() => {
    const node = statsRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStatsTrigger((n) => n + 1);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const filteredMembers = useMemo(() => {
    if (activeDept === "All") return coreTeam;
    return coreTeam.filter((m) => m.department === activeDept);
  }, [activeDept]);

  return (
    <div className="w-full bg-white text-slate-900">
      {/* 1. Centered 380px Page Hero Banner */}
      <section className="relative overflow-hidden border-b border-slate-200/80 min-h-[320px] sm:min-h-[350px] lg:h-[380px] flex items-center justify-center">
        <img
          src={heroBg}
          alt="Sernite bright modern studio lounge"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/75 via-white/70 to-[#F8FAFC]/94"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_72%_at_50%_50%,rgba(255,255,255,0.93)_0%,rgba(255,255,255,0.52)_64%,rgba(255,255,255,0)_100%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none hidden sm:block absolute top-4 left-5 w-10 h-10 border-t-2 border-l-2 border-blue-600/40 rounded-tl-xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none hidden sm:block absolute bottom-4 right-5 w-10 h-10 border-b-2 border-r-2 border-blue-600/40 rounded-br-xl"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-3.5">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/80 text-[11px] font-medium text-slate-600 shadow-xs"
            >
              <Link to="/" className="hover:text-blue-700 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3 h-3 text-slate-400" />
              <span className="text-slate-900 font-semibold">Our Team</span>
            </nav>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50/95 backdrop-blur-sm border border-blue-200/80 text-blue-700 text-[10px] font-semibold uppercase tracking-[0.08em]">
              <Users className="w-3 h-3 text-blue-600" />
              Meet the People
            </span>
          </div>

          <h1
            className="text-2xl sm:text-4xl lg:text-[44px] font-bold text-slate-950 tracking-[-0.02em] leading-[1.15]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            The Minds Behind{" "}
            <span className="relative inline-block text-blue-700">
              Sernite&apos;s Innovation.
              <svg
                className="absolute -bottom-1 left-0 w-full h-2 text-blue-300"
                viewBox="0 0 280 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8.5C72 2.5 204 2.5 278 8"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-3.5 max-w-2xl mx-auto text-sm sm:text-[15px] text-slate-700 leading-relaxed">
            Engineers, product designers, and problem solvers united by one
            focus — building dependable digital products that help businesses
            grow.
          </p>
        </div>
      </section>

      {/* 2. Leadership Spotlight (3 Wide Cards) */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-2.5">
                Leadership
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Guiding Every Build
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Hands-on leads who stay involved in architecture, design reviews,
              and client milestones — not hidden behind layers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {leadership.map((leader, idx) => (
              <article
                key={leader.name}
                className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 hover:-translate-y-1 hover:shadow-[0_20px_42px_-22px_rgba(37,99,235,0.26)] transition-all duration-200 flex flex-col"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 z-10"
                />

                {/* Slim Designer Ribbon Header */}
                <div
                  className={`relative h-24 bg-gradient-to-br ${leader.bannerGrad} border-b border-slate-100 overflow-hidden px-5 pt-4 flex items-start justify-between`}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-45 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px]"
                  />
                  <span
                    aria-hidden="true"
                    className="relative z-10 text-2xl font-bold text-slate-300/80 group-hover:text-blue-300/90 transition-colors tabular-nums leading-none"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    0{idx + 1}
                  </span>
                  <span className="relative z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm border border-slate-200/80 text-[10.5px] font-bold text-slate-700 shadow-2xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                    {leader.exp}
                  </span>
                </div>

                {/* Overlapping Avatar + Details */}
                <div className="px-6 pb-6 pt-0 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="relative -mt-10 mb-3.5 flex items-end justify-between gap-3">
                      <div className="relative inline-block">
                        <div
                          className={`w-[72px] h-[72px] rounded-2xl bg-gradient-to-br ${leader.avatarGrad} text-white text-xl font-bold flex items-center justify-center shadow-[0_14px_28px_-10px_rgba(15,23,42,0.45)] ring-4 ring-white group-hover:scale-105 transition-transform duration-300`}
                          style={{
                            fontFamily: "'Playfair Display', Georgia, serif",
                          }}
                        >
                          {leader.initials}
                        </div>
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white"
                        />
                      </div>

                      <span className="mb-1 px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-100 text-[10.5px] font-bold text-blue-700">
                        {leader.role}
                      </span>
                    </div>

                    <h3
                      className="text-xl font-bold text-slate-950 group-hover:text-blue-700 transition-colors leading-snug"
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                      }}
                    >
                      {leader.name}
                    </h3>

                    <p className="mt-2 text-[13.5px] text-slate-600 leading-relaxed">
                      {leader.bio}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {leader.skills.map((s) => (
                        <span
                          key={s}
                          className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200/85 text-[11px] font-semibold text-slate-700"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Balanced Footer Row */}
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Connect
                    </span>
                    <div className="flex items-center gap-2">
                      <a
                        href="#"
                        aria-label={`${leader.name} LinkedIn`}
                        className="w-8 h-8 rounded-lg bg-[#F8FAFC] border border-slate-200/80 text-slate-600 hover:bg-blue-600 hover:border-blue-600 hover:text-white flex items-center justify-center transition-colors"
                      >
                        <LinkedInIcon />
                      </a>
                      <a
                        href="#"
                        aria-label={`${leader.name} GitHub`}
                        className="w-8 h-8 rounded-lg bg-[#F8FAFC] border border-slate-200/80 text-slate-600 hover:bg-slate-900 hover:border-slate-900 hover:text-white flex items-center justify-center transition-colors"
                      >
                        <GitHubIcon />
                      </a>
                      <a
                        href="#"
                        aria-label={`${leader.name} X`}
                        className="w-8 h-8 rounded-lg bg-[#F8FAFC] border border-slate-200/80 text-slate-600 hover:bg-slate-900 hover:border-slate-900 hover:text-white flex items-center justify-center transition-colors"
                      >
                        <XIcon />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Department Filter Bar + 4. Core Team Grid */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-2.5">
                Core Team
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Specialists Across Disciplines
              </h2>
            </div>

            {/* Department Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
              {departments.map((dept) => {
                const active = activeDept === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setActiveDept(dept)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-all cursor-pointer ${
                      active
                        ? "bg-blue-600 text-white border-blue-600 shadow-[0_6px_14px_-6px_rgba(37,99,235,0.65)]"
                        : "bg-white text-slate-700 border-slate-200/90 hover:border-blue-300 hover:text-blue-700"
                    }`}
                  >
                    {dept}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredMembers.map((member, idx) => (
              <article
                key={member.name}
                className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-20px_rgba(37,99,235,0.24)] transition-all duration-200 flex flex-col"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-600 to-sky-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 z-10"
                />

                {/* Slim Designer Ribbon */}
                <div
                  className={`relative h-[74px] bg-gradient-to-br ${member.tileBg} border-b border-slate-100 px-4 pt-3 flex items-start justify-between overflow-hidden`}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-45 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:14px_14px]"
                  />
                  <span className="relative z-10 px-2 py-0.5 rounded-full bg-white/95 border border-slate-200/80 text-[10px] font-bold uppercase tracking-wider text-slate-600 shadow-2xs">
                    {member.department}
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative z-10 text-base font-bold text-slate-300/90 group-hover:text-blue-300 transition-colors tabular-nums leading-none"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    0{idx + 1}
                  </span>
                </div>

                {/* Overlapping Avatar + Member Info */}
                <div className="px-5 pb-5 pt-0 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="relative -mt-8 mb-3 inline-block">
                      <div
                        className={`w-16 h-16 rounded-2xl ${member.avatarBg} text-white text-lg font-bold flex items-center justify-center shadow-[0_12px_24px_-10px_rgba(15,23,42,0.45)] ring-4 ring-white group-hover:scale-105 transition-transform duration-300`}
                        style={{
                          fontFamily: "'Playfair Display', Georgia, serif",
                        }}
                      >
                        {member.initials}
                      </div>
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white"
                      />
                    </div>

                    <h3 className="text-[16px] font-bold text-slate-950 group-hover:text-blue-700 transition-colors leading-snug">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-blue-700 mt-0.5">
                      {member.title}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {member.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 rounded-md bg-[#F8FAFC] border border-slate-200/85 text-[10.5px] font-semibold text-slate-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
                      Connect
                    </span>
                    <div className="flex items-center gap-1.5">
                      <a
                        href="#"
                        aria-label={`${member.name} LinkedIn`}
                        className="w-7 h-7 rounded-lg bg-[#F8FAFC] border border-slate-200/80 text-slate-500 hover:bg-blue-600 hover:border-blue-600 hover:text-white flex items-center justify-center transition-colors"
                      >
                        <LinkedInIcon />
                      </a>
                      {member.hasGithub && (
                        <a
                          href="#"
                          aria-label={`${member.name} GitHub`}
                          className="w-7 h-7 rounded-lg bg-[#F8FAFC] border border-slate-200/80 text-slate-500 hover:bg-slate-900 hover:border-slate-900 hover:text-white flex items-center justify-center transition-colors"
                        >
                          <GitHubIcon />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Life at Sernite — Editorial 4/8 Split Culture Section */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Intro Panel */}
            <div className="lg:col-span-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-3">
                Life at Sernite
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em] leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Our Culture &amp; Work Values
              </h2>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                Calm focus, honest communication, and pride in engineering craft
                — how our team ships dependable products without burnout.
              </p>

              <div className="mt-6 rounded-2xl bg-[#F8FAFC] border border-slate-200/90 p-4 space-y-2">
                <p className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  Weekly demos &amp; open feedback loops
                </p>
                <p className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  Remote-friendly &amp; async-first workflow
                </p>
              </div>

              <Link
                to="/careers"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors group"
              >
                Explore open roles
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Right 2x2 Designer Value Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {cultureValues.map((val) => {
                const Icon = val.icon;
                return (
                  <article
                    key={val.num}
                    className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200/90 border-l-4 border-l-blue-600/80 hover:border-blue-200 hover:border-l-blue-600 p-5 sm:p-6 hover:-translate-y-1 hover:shadow-[0_18px_36px_-22px_rgba(37,99,235,0.24)] transition-all duration-200 flex flex-col justify-between"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-8 -right-8 w-24 h-24 rounded-full bg-blue-50/0 group-hover:bg-blue-50/90 transition-colors duration-300"
                    />
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center transition-all group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white group-hover:shadow-[0_8px_18px_-6px_rgba(37,99,235,0.45)]">
                          <Icon className="w-[18px] h-[18px]" />
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded-full bg-[#F8FAFC] border border-slate-200/80 text-[10px] font-bold uppercase tracking-wider text-slate-600 group-hover:bg-blue-50 group-hover:border-blue-200 group-hover:text-blue-700 transition-colors">
                            {val.tag}
                          </span>
                          <span
                            className="text-sm font-bold text-slate-300 group-hover:text-blue-200 transition-colors tabular-nums"
                            style={{
                              fontFamily: "'Playfair Display', Georgia, serif",
                            }}
                          >
                            {val.num}
                          </span>
                        </div>
                      </div>
                      <h3 className="text-[16px] font-bold text-slate-950 group-hover:text-blue-700 transition-colors leading-snug">
                        {val.title}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] text-slate-600 leading-relaxed">
                        {val.desc}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Animated Team Stats Strip (Scroll + Hover Re-Trigger) */}
      <section
        ref={statsRef}
        onMouseEnter={() => setStatsTrigger((n) => n + 1)}
        className="py-12 sm:py-14 bg-[#F8FAFC] border-y border-slate-200/80"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-slate-200/90 shadow-[0_18px_42px_-26px_rgba(37,99,235,0.2)] overflow-hidden grid grid-cols-2 lg:grid-cols-4">
            {teamStats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className={`group p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-center justify-center sm:justify-start gap-4 text-center sm:text-left hover:bg-blue-50/35 transition-colors ${
                    idx < 3
                      ? "border-b lg:border-b-0 border-slate-200/80"
                      : ""
                  } ${idx % 2 === 0 ? "border-r border-slate-200/80" : ""} ${
                    idx === 1 ? "lg:border-r lg:border-slate-200/80" : ""
                  } ${idx === 2 ? "border-b-0" : ""}`}
                >
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shrink-0 transition-all group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white group-hover:shadow-[0_8px_18px_-6px_rgba(37,99,235,0.5)]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p
                      className="text-3xl sm:text-[34px] font-bold text-slate-950 group-hover:text-blue-700 transition-colors leading-none tabular-nums"
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                      }}
                    >
                      <AnimatedCount
                        target={stat.target}
                        suffix={stat.suffix}
                        triggerKey={statsTrigger}
                      />
                    </p>
                    <p className="text-xs sm:text-[13px] font-semibold text-slate-500 mt-1.5">
                      {stat.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Join Our Team Banner (Links to Careers) */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-slate-950 text-white px-6 py-10 sm:px-12 sm:py-14 text-center shadow-[0_24px_60px_-24px_rgba(15,23,42,0.5)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/4 w-72 h-72 rounded-full bg-blue-600/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 right-1/4 w-72 h-72 rounded-full bg-sky-500/20 blur-3xl"
            />

            <div className="relative z-10 max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold uppercase tracking-wider text-blue-200 mb-4">
                We&apos;re Hiring
              </span>
              <h2
                className="text-2xl sm:text-4xl font-bold text-white tracking-[-0.02em] leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Want to build impactful technology with us?
              </h2>
              <p className="mt-3 text-sm sm:text-[15.5px] text-slate-300 leading-relaxed">
                We&apos;re always looking for curious developers, designers, and
                problem solvers.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                  to="/careers"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-[0_10px_24px_-8px_rgba(37,99,235,0.75)] transition-all"
                >
                  View Open Roles
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-white/10 hover:bg-white/18 border border-white/20 transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurTeam;
