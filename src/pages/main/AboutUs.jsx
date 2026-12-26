import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronRight,
  Target,
  Eye,
  Lightbulb,
  ShieldCheck,
  Code2,
  HeartHandshake,
  Search,
  Layout,
  Rocket,
  CheckCircle2,
  Quote,
  Briefcase,
  Users,
  Layers,
  Headphones,
} from "lucide-react";
import storyPhoto from "../../assets/about-studio.jpg";
import aboutHeroBg from "../../assets/about-hero-bg.jpg";

/* -------------------------------------------------------------------------- */
/*                               ABOUT US DATA                                */
/* -------------------------------------------------------------------------- */

const stats = [
  {
    target: 50,
    suffix: "+",
    label: "Projects Delivered",
    sublabel: "Shipped on schedule",
    icon: Briefcase,
  },
  {
    target: 30,
    suffix: "+",
    label: "Happy Clients",
    sublabel: "Startups & enterprises",
    icon: Users,
  },
  {
    target: 10,
    suffix: "+",
    label: "Technology Domains",
    sublabel: "Web, mobile, cloud & AI",
    icon: Layers,
  },
  {
    target: 24,
    suffix: "/7",
    label: "Dedicated Support",
    sublabel: "Always here post-launch",
    icon: Headphones,
  },
];

const coreValues = [
  {
    icon: Lightbulb,
    title: "Innovation First",
    desc: "We adopt practical, modern tools that give products a lasting edge.",
  },
  {
    icon: HeartHandshake,
    title: "Transparent Process",
    desc: "Clear milestones, honest estimates, and direct weekly updates.",
  },
  {
    icon: Code2,
    title: "Quality Engineering",
    desc: "Readable, tested, and maintainable code built for real growth.",
  },
  {
    icon: ShieldCheck,
    title: "Client-Centric Approach",
    desc: "Every design and technical call starts with your business goals.",
  },
];

const workSteps = [
  {
    num: "01",
    duration: "Week 1",
    icon: Search,
    title: "Discovery & Planning",
    desc: "Understand your goals, users, scope, and timeline before a line of code.",
    deliverable: "Roadmap & clear quote",
  },
  {
    num: "02",
    duration: "Week 2",
    icon: Layout,
    title: "UI/UX & Architecture",
    desc: "Wireframes, visual screens, database schema, and API structure.",
    deliverable: "Figma UI & tech plan",
  },
  {
    num: "03",
    duration: "Weeks 3–6",
    icon: Code2,
    title: "Development & Testing",
    desc: "Clean MERN, mobile, and cloud builds reviewed with thorough QA.",
    deliverable: "Weekly live demos",
  },
  {
    num: "04",
    duration: "Ongoing",
    icon: Rocket,
    title: "Launch & Support",
    desc: "Smooth production deployment, monitoring, and ongoing care.",
    deliverable: "Deployment & SLA care",
  },
];

const leadershipTeam = [
  {
    name: "Ankit Sharma",
    role: "Founder & Tech Lead",
    initials: "AS",
    avatarBg: "bg-blue-600",
    bannerBg: "from-blue-600/15 via-sky-500/10 to-slate-100",
    exp: "8+ yrs",
    specialty: "MERN & Cloud",
    bio: "Full-stack architect focused on scalable web & cloud systems.",
  },
  {
    name: "Meera Joshi",
    role: "Head of Engineering",
    initials: "MJ",
    avatarBg: "bg-slate-900",
    bannerBg: "from-slate-800/15 via-blue-500/10 to-slate-100",
    exp: "7+ yrs",
    specialty: "Backend & QA",
    bio: "Leads backend reliability, APIs, and sprint delivery.",
  },
  {
    name: "Kabir Verma",
    role: "UI/UX Design Lead",
    initials: "KV",
    avatarBg: "bg-sky-600",
    bannerBg: "from-sky-500/15 via-blue-400/10 to-slate-100",
    exp: "6+ yrs",
    specialty: "Product UI",
    bio: "Crafts simple, intuitive interfaces for web & mobile apps.",
  },
  {
    name: "Nidhi Rao",
    role: "Cloud & AI Lead",
    initials: "NR",
    avatarBg: "bg-indigo-600",
    bannerBg: "from-indigo-500/15 via-blue-400/10 to-slate-100",
    exp: "6+ yrs",
    specialty: "AWS & AI",
    bio: "Builds AWS deployments, CI/CD pipelines, and AI workflows.",
  },
];

const trustChecklist = [
  { title: "Modern Tech Stack", desc: "React, Node, AWS & AI", icon: Code2 },
  { title: "Agile Weekly Delivery", desc: "Working demos every week", icon: Rocket },
  { title: "Scalable Architecture", desc: "Ready for real growth", icon: Layers },
  { title: "Security First", desc: "Auth, roles & clean APIs", icon: ShieldCheck },
  { title: "On-Time Milestones", desc: "Clear dates, no guesswork", icon: CheckCircle2 },
  { title: "Post-Launch Care", desc: "Updates & SLA support", icon: Headphones },
];

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
    <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
  </svg>
);

const AnimatedStat = ({ stat, playKey }) => {
  const [count, setCount] = useState(stat.target);
  const Icon = stat.icon;

  useEffect(() => {
    if (playKey === 0) return undefined;

    let frameId;
    const duration = 1100;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out for smooth natural deceleration
      const eased = 1 - (1 - progress) ** 3;
      setCount(Math.round(eased * stat.target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [playKey, stat.target]);

  return (
    <div className="group flex flex-col items-center justify-center px-6 py-8 sm:py-10 text-center transition-colors duration-200 hover:bg-blue-50/40 relative">
      {/* Animated thin top blue accent on hover */}
      <span
        className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] bg-blue-600 scale-x-0 group-hover:scale-x-100 origin-center transition-transform duration-300"
        aria-hidden="true"
      />
      <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center mb-3.5 transition-colors duration-200">
        <Icon className="w-5 h-5" />
      </div>
      <p className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-950 tabular-nums leading-none">
        {count}
        <span className="text-blue-600">{stat.suffix}</span>
      </p>
      <p className="mt-2.5 text-sm sm:text-[15px] font-bold text-slate-900">
        {stat.label}
      </p>
      <p className="mt-0.5 text-xs text-slate-500">{stat.sublabel}</p>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*                             ABOUT US COMPONENT                             */
/* -------------------------------------------------------------------------- */

const AboutUs = () => {
  const statsSectionRef = useRef(null);
  const wasVisibleRef = useRef(false);
  const [playKey, setPlayKey] = useState(0);

  useEffect(() => {
    const node = statsSectionRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !wasVisibleRef.current) {
          wasVisibleRef.current = true;
          setPlayKey((k) => k + 1);
        } else if (!entry.isIntersecting) {
          wasVisibleRef.current = false;
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const replayStats = () => {
    setPlayKey((k) => k + 1);
  };

  return (
    <div className="w-full bg-white text-slate-900">
      {/* 1. Page Hero Banner — compact 380px centered banner over glass HQ bg */}
      <section className="relative overflow-hidden border-b border-slate-200/80 min-h-[300px] sm:min-h-[340px] lg:h-[380px] flex items-center justify-center">
        {/* Full-bleed background photo */}
        <img
          src={aboutHeroBg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.02]"
        />
        {/* Crisp bright readable overlay veil */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/75 via-white/80 to-[#F8FAFC]/95"
          aria-hidden="true"
        />
        {/* Soft centered radial highlight behind headline */}
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_65%_at_50%_50%,rgba(255,255,255,0.9)_0%,rgba(255,255,255,0)_100%)]"
          aria-hidden="true"
        />
        {/* Subtle decorative corner framing lines */}
        <div
          className="pointer-events-none hidden sm:block absolute top-4 left-5 w-10 h-10 border-t-2 border-l-2 border-blue-600/35 rounded-tl-xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none hidden sm:block absolute bottom-4 right-5 w-10 h-10 border-b-2 border-r-2 border-blue-600/35 rounded-br-xl"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
          {/* Frosted Breadcrumb + Badge Row */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-3.5">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 backdrop-blur-md border border-slate-200/80 text-[11px] font-medium text-slate-600 shadow-xs"
            >
              <Link to="/" className="hover:text-blue-700 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3 h-3 text-slate-400" />
              <span className="text-slate-900 font-semibold">About Us</span>
            </nav>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50/95 backdrop-blur-sm border border-blue-200/80 text-blue-700 text-[10px] font-semibold uppercase tracking-[0.08em]">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              Who We Are
            </span>
          </div>

          <h1
            className="text-2xl sm:text-4xl lg:text-[42px] font-bold text-slate-950 tracking-[-0.02em] leading-[1.15]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Engineering{" "}
            <span className="relative inline-block text-blue-700">
              Digital Excellence
              <svg
                className="absolute -bottom-1 left-0 w-full h-2 text-blue-300"
                viewBox="0 0 320 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8.5C82 2.5 228 2.5 318 8"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            for Modern Businesses.
          </h1>

          <p className="mt-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed max-w-2xl mx-auto">
            Sernite Technology Services builds scalable web platforms, mobile
            apps, cloud infrastructure, and AI solutions for growing teams.
          </p>

          {/* Compact frosted highlight pills */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {["50+ Projects Delivered", "Noida & Bengaluru", "24/7 Support"].map(
              (item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 backdrop-blur-md border border-slate-200/80 text-[11px] font-semibold text-slate-800 shadow-xs"
                >
                  <CheckCircle2 className="w-3 h-3 text-blue-600" />
                  {item}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* 2. Company Story & Intro ("Our Story") */}
      <section className="py-12 sm:py-14 lg:py-16 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Sleek Studio Photo with Diagonal Corner Accents */}
            <div className="lg:col-span-5 relative flex">
              <div
                className="pointer-events-none hidden sm:block absolute -top-3 -left-3 w-16 h-16 border-t-[3px] border-l-[3px] border-blue-600 rounded-tl-3xl z-0"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none hidden sm:block absolute -bottom-3 -right-3 w-16 h-16 border-b-[3px] border-r-[3px] border-blue-600 rounded-br-3xl z-0"
                aria-hidden="true"
              />

              <div className="relative z-10 w-full min-h-[260px] lg:min-h-0 rounded-2xl overflow-hidden bg-slate-200 border border-slate-200/90 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.16)]">
                <img
                  src={storyPhoto}
                  alt="Modern minimalist white and blue software engineering studio at Sernite"
                  className="absolute inset-0 w-full h-full object-cover object-center block"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />

                {/* Top-left pill */}
                <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-white/92 backdrop-blur-md text-slate-800 border border-white/80 shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                  Noida &amp; Bengaluru
                </span>

                {/* Bottom-right compact badge */}
                <div className="absolute bottom-3.5 right-3.5 bg-white/92 backdrop-blur-md rounded-xl border border-white/80 shadow-sm px-3.5 py-2 flex items-center gap-3">
                  <div>
                    <p className="text-xs font-extrabold text-blue-600 leading-none">
                      Since 2020
                    </p>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      50+ Products Shipped
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Story + Mini Milestones + Founder Note */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                  Our Story
                </span>
                <h2
                  className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em] leading-tight"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Built to make software delivery simple and reliable.
                </h2>
              </div>

              <div className="space-y-2.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                <p>
                  Sernite started with a simple observation: too many businesses
                  struggle with slow agencies, unclear pricing, and software
                  that breaks as traffic grows. We built a team that communicates
                  clearly and ships dependable products on time.
                </p>
                <p>
                  Today, our engineers, designers, and cloud specialists work
                  across ten domains — turning rough ideas into fast, secure
                  platforms teams rely on every day.
                </p>
              </div>

              {/* Mini 3-Step Journey Strip */}
              <div className="grid grid-cols-3 gap-3 pt-1">
                {[
                  { year: "2020", label: "Founded in Noida" },
                  { year: "2023", label: "25+ Projects Live" },
                  { year: "2026", label: "10 Tech Domains" },
                ].map((m) => (
                  <div
                    key={m.year}
                    className="rounded-xl bg-white border border-slate-200/85 px-3.5 py-2.5 shadow-xs"
                  >
                    <p className="text-sm font-extrabold text-blue-600 leading-none">
                      {m.year}
                    </p>
                    <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Polished Founder's Note Card */}
              <div className="rounded-2xl bg-white border border-slate-200/90 border-l-4 border-l-blue-600 p-4 shadow-xs flex items-start justify-between gap-3">
                <div className="space-y-2">
                  <p className="text-[13.5px] text-slate-700 leading-relaxed italic">
                    &ldquo;Good technology should feel effortless to use and
                    easy to grow. Our job is to take the complexity off your
                    plate.&rdquo;
                  </p>
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-slate-900 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                      AS
                    </div>
                    <p className="text-xs font-semibold text-slate-900">
                      Ankit Sharma{" "}
                      <span className="font-normal text-slate-500">
                        &middot; Founder, Sernite
                      </span>
                    </p>
                  </div>
                </div>
                <Quote className="w-6 h-6 text-blue-100 shrink-0 mt-0.5 hidden sm:block" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Key Stats Strip — full-width animated count-up band */}
      <section
        ref={statsSectionRef}
        onMouseEnter={replayStats}
        className="w-full bg-white border-b border-slate-200/80"
        aria-label="Key company statistics"
      >
        <div className="max-w-[1440px] mx-auto px-2 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-slate-200/80">
            {stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`${
                  idx < 3 ? "lg:border-r border-slate-200/80" : ""
                } ${idx % 2 === 0 ? "border-r border-slate-200/80" : ""} ${
                  idx < 2 ? "border-b lg:border-b-0 border-slate-200/80" : ""
                }`}
              >
                <AnimatedStat stat={stat} playKey={playKey} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Mission, Vision & Core Values — contrasting pair + numbered values */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              Purpose &amp; Principles
            </span>
            <h2
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-[-0.02em]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Mission, Vision &amp; Core Values
            </h2>
            <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600">
              The principles that guide every design decision, line of code, and
              client partnership at Sernite.
            </p>
          </div>

          {/* Top Row: Contrasting Mission (White) & Vision (Royal Blue) Pair */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            {/* Mission — Crisp White */}
            <div className="relative overflow-hidden rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-7 shadow-[0_14px_34px_-20px_rgba(15,23,42,0.12)] flex flex-col justify-between">
              <span
                className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] bg-blue-600"
                aria-hidden="true"
              />
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center">
                    <Target className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
                    Mission
                  </span>
                </div>
                <h3
                  className="text-xl sm:text-2xl font-bold text-slate-950"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Our Mission
                </h3>
                <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                  To deliver fast, secure, and well-crafted digital products
                  that solve real business problems, cut manual effort, and help
                  teams grow with confidence.
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-slate-700">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                  Practical solutions
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                  Clean, maintainable builds
                </span>
              </div>
            </div>

            {/* Vision — Deep Royal Blue Accent Card */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-blue-700 to-slate-900 text-white p-6 sm:p-7 shadow-[0_18px_40px_-18px_rgba(37,99,235,0.45)] flex flex-col justify-between">
              <div
                className="pointer-events-none absolute -top-14 -right-14 w-48 h-48 rounded-full bg-white/10 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-white/15 border border-white/25 text-white flex items-center justify-center backdrop-blur-xs">
                    <Eye className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-50 bg-white/15 px-2.5 py-1 rounded-full border border-white/20">
                    Vision
                  </span>
                </div>
                <h3
                  className="text-xl sm:text-2xl font-bold text-white"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Our Vision
                </h3>
                <p className="mt-2.5 text-sm sm:text-[15px] text-blue-50/90 leading-relaxed">
                  To be the trusted long-term engineering partner for ambitious
                  businesses worldwide — known for clean code, honest advice,
                  and dependable execution.
                </p>
              </div>

              <div className="relative mt-5 pt-4 border-t border-white/15 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-blue-50">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-300" />
                  Global engineering standard
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-300" />
                  Long-term partnerships
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Row: 4 Numbered Core Values */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {coreValues.map((value, idx) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200/90 p-5 hover:border-blue-300 hover:shadow-[0_14px_30px_-16px_rgba(37,99,235,0.2)] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span
                    className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] bg-blue-600 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                    aria-hidden="true"
                  />
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-700 transition-colors">
                      0{idx + 1}
                    </span>
                  </div>
                  <h4 className="text-[15px] font-bold text-slate-950 group-hover:text-blue-700 transition-colors">
                    {value.title}
                  </h4>
                  <p className="mt-1.5 text-[13px] text-slate-600 leading-relaxed">
                    {value.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Our Work Process — connected royal-blue 4-step timeline */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                How We Work
              </span>
              <h2
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                From idea to live product in 4 clear steps
              </h2>
              <p className="mt-2 text-sm sm:text-[15px] text-slate-600">
                A predictable workflow with weekly visibility — zero guesswork.
              </p>
            </div>

            <Link
              to="/request-quote"
              className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-blue-700 bg-blue-50/70 border border-blue-100 hover:bg-blue-100/70 transition-colors shrink-0"
            >
              Start step 01
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="relative">
            {/* Desktop Gradient Timeline Track */}
            <div
              className="hidden lg:block absolute top-5 left-[12.5%] right-[12.5%] h-[3px] rounded-full bg-gradient-to-r from-blue-600 via-blue-400 to-sky-300 z-0"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">
              {workSteps.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.num} className="group flex flex-col">
                    {/* Connected Numbered Timeline Node (Desktop) */}
                    <div className="hidden lg:flex items-center justify-center mb-5">
                      <div className="w-10 h-10 rounded-full bg-white border-2 border-blue-600 text-blue-700 group-hover:bg-blue-600 group-hover:text-white group-hover:scale-110 flex items-center justify-center text-xs font-extrabold shadow-sm transition-all duration-200">
                        {step.num}
                      </div>
                    </div>

                    {/* Sleek Step Card */}
                    <div className="flex-1 flex flex-col justify-between rounded-2xl bg-[#F8FAFC] hover:bg-white border border-slate-200/90 hover:border-blue-300 hover:shadow-[0_16px_34px_-18px_rgba(37,99,235,0.22)] hover:-translate-y-1 p-5 transition-all duration-200">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <div className="w-10 h-10 rounded-xl bg-white border border-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center shadow-xs transition-colors">
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="lg:hidden text-[11px] font-bold px-2 py-0.5 rounded-md bg-blue-600 text-white">
                              {step.num}
                            </span>
                            <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-600">
                              {step.duration}
                            </span>
                          </div>
                        </div>

                        <h3 className="text-base font-bold text-slate-950 group-hover:text-blue-700 transition-colors">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 text-[13.5px] text-slate-600 leading-relaxed">
                          {step.desc}
                        </p>
                      </div>

                      <div className="mt-4 pt-3.5 border-t border-slate-200/70 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        <span>{step.deliverable}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Leadership / Team Preview — sleek framed profile cards */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                Leadership
              </span>
              <h2
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Meet the people leading Sernite
              </h2>
              <p className="mt-2 text-sm sm:text-[15px] text-slate-600">
                Experienced engineers and designers directly involved in every
                project we ship.
              </p>
            </div>

            <Link
              to="/team"
              className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-blue-700 bg-white border border-slate-200 hover:border-blue-200 hover:bg-blue-50/60 transition-colors shrink-0"
            >
              Meet Full Team
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {leadershipTeam.map((member) => (
              <div
                key={member.name}
                className="group rounded-2xl bg-white border border-slate-200/90 overflow-hidden hover:border-blue-300 hover:shadow-[0_18px_38px_-18px_rgba(37,99,235,0.22)] hover:-translate-y-1 transition-all duration-200 flex flex-col"
              >
                {/* Soft Gradient Top Strip */}
                <div
                  className={`relative h-20 bg-gradient-to-br ${member.bannerBg} px-4 pt-3 flex items-start justify-end`}
                >
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/90 text-slate-700 border border-white shadow-xs">
                    {member.exp}
                  </span>
                </div>

                {/* Overlapping Avatar + Info */}
                <div className="px-5 pb-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="-mt-8 mb-3.5 relative inline-block">
                      <div
                        className={`w-16 h-16 rounded-2xl ${member.avatarBg} text-white text-lg font-bold flex items-center justify-center border-4 border-white shadow-md`}
                      >
                        {member.initials}
                      </div>
                      <span
                        className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="text-base font-bold text-slate-950 group-hover:text-blue-700 transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-blue-600 mt-0.5">
                      {member.role}
                    </p>
                    <p className="mt-2.5 text-[13px] text-slate-600 leading-relaxed">
                      {member.bio}
                    </p>
                  </div>

                  {/* Bottom Specialty + LinkedIn */}
                  <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-slate-100 text-slate-600">
                      {member.specialty}
                    </span>
                    <a
                      href="#"
                      aria-label={`${member.name} on LinkedIn`}
                      className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-colors"
                    >
                      <LinkedInIcon />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why Choose Sernite? — compact 3x2 trust tiles */}
      <section className="py-12 sm:py-14 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                Why Choose Sernite
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em] leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Dependable quality at every milestone.
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-md">
                We combine senior engineering discipline with flexible,
                transparent communication so your product ships cleanly and
                stays easy to grow.
              </p>
              <div className="pt-1">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors group"
                >
                  Start a conversation
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {trustChecklist.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group rounded-2xl bg-[#F8FAFC] hover:bg-white border border-slate-200/85 hover:border-blue-300 hover:shadow-[0_12px_28px_-14px_rgba(37,99,235,0.2)] hover:-translate-y-0.5 p-4 transition-all duration-200"
                  >
                    <div className="w-9 h-9 rounded-xl bg-white border border-slate-200/80 text-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 flex items-center justify-center mb-3 transition-all duration-200">
                      <Icon className="w-[18px] h-[18px]" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Bottom Call-to-Action Banner */}
      <section className="pb-16 sm:pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-slate-900 px-6 py-12 sm:px-12 sm:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <h2
                className="text-2xl sm:text-3xl font-bold tracking-tight text-white"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Ready to build your next big product with us?
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                Share your goals and timeline — we&apos;ll reply with honest
                guidance and a clear project estimate within 24 hours.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/request-quote"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors"
              >
                Request a Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium text-white border border-slate-700 hover:border-slate-500 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
