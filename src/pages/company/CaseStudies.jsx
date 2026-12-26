import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronRight,
  X,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Clock,
  Users,
  Building2,
  BookOpen,
  Sparkles,
  Quote,
  Target,
  Layers,
} from "lucide-react";

import heroBg from "../../assets/about-hero-bg.jpg";
import finpulseImg from "../../assets/project-finpulse.jpg";
import kartnestImg from "../../assets/project-kartnest.jpg";
import medisyncImg from "../../assets/project-medisync.jpg";
import serviceWebBg from "../../assets/service-web-bg.jpg";
import hero3dImg from "../../assets/hero-3d.jpg";
import aboutStudioImg from "../../assets/about-studio.jpg";

/* -------------------------------------------------------------------------- */
/*                              CASE STUDIES DATA                             */
/* -------------------------------------------------------------------------- */

const filterTabs = [
  "All",
  "FinTech",
  "Healthcare",
  "E-commerce",
  "EdTech",
  "AI & ML",
  "Cloud",
];

const caseStudies = [
  {
    id: "kartnest-scale",
    featured: true,
    filter: "E-commerce",
    industry: "E-commerce",
    service: "Web & Mobile Commerce",
    title: "Scaling an E-commerce Platform to 100K+ Monthly Orders",
    overview:
      "How Sernite re-architected a slow D2C storefront into a sub-second headless platform built to absorb festive traffic peaks without cart drop-offs.",
    client: "KartNest Retail Pvt. Ltd.",
    timeline: "8 Weeks",
    teamSize: "4 Engineers",
    goal: "Eliminate mobile checkout lag and keep inventory accurate during flash sales.",
    challenge:
      "KartNest's plugin-heavy legacy theme slowed category browsing to 4.5+ seconds on mobile networks. During festive campaigns, stale stock counts led to cancelled orders, frustrated buyers, and heavy support queues.",
    solution:
      "We moved the storefront to a fast React & Next.js frontend backed by Node.js microservices, Redis caching, live SKU reservations, and a streamlined 2-step Razorpay/UPI checkout flow.",
    keyResult: "65% surge in completed mobile sales within 60 days",
    metrics: [
      { value: "+65%", label: "Mobile Sales" },
      { value: "0.8s", label: "Avg Load Time" },
      { value: "99.9%", label: "Peak Uptime" },
    ],
    techStack: ["Next.js", "Node.js", "MongoDB", "Redis", "Razorpay", "AWS"],
    quote: {
      text: "Festive sales used to keep us up all night worrying about crashes. After the rebuild, checkout stayed instant even at 4x normal volume.",
      author: "Meera Nair",
      role: "Co-Founder, KartNest Retail",
    },
    image: kartnestImg,
  },
  {
    id: "finpulse-reconciliation",
    filter: "FinTech",
    industry: "FinTech",
    service: "Web Development",
    title: "Automating Daily Merchant Reconciliation Across 12K+ Records",
    overview:
      "Finance staff spent 4+ hours each morning matching fragmented gateway CSV exports manually — slowing settlements and risking costly reporting errors.",
    client: "FinPulse Technologies",
    timeline: "8 Weeks",
    teamSize: "3 Engineers",
    goal: "Create one secure, audited dashboard reconciling daily transactions automatically.",
    challenge:
      "Settlement files arrived in inconsistent formats from three payment partners. Analysts copied rows into spreadsheets, making discrepancy audits slow and hard to trace.",
    solution:
      "Engineered a role-based MERN portal with scheduled CSV ingestion, automated mismatch flagging, approval workflows, immutable audit trails, and instant PDF/CSV exports.",
    keyResult: "Reduced daily reconciliation time by 64%",
    metrics: [
      { value: "-64%", label: "Ops Time" },
      { value: "12K+", label: "Daily Records" },
      { value: "0", label: "Missed Audits" },
    ],
    techStack: ["React.js", "Node.js", "Express", "MongoDB", "JWT RBAC"],
    quote: {
      text: "What took our analysts half a workday now finishes before morning stand-up — with clear flags on every exception.",
      author: "Ankit Verma",
      role: "Head of Operations, FinPulse",
    },
    image: finpulseImg,
  },
  {
    id: "medisync-telehealth",
    filter: "Healthcare",
    industry: "Healthcare",
    service: "Mobile App Development",
    title: "Cutting Missed Clinic Visits With a Unified Telehealth Suite",
    overview:
      "Multi-branch clinics struggled with phone-only booking, scattered patient notes, and high no-show rates across busy appointment slots.",
    client: "MediSync Health Network",
    timeline: "9 Weeks",
    teamSize: "4 Engineers",
    goal: "Give doctors a calm tablet schedule and patients effortless online booking & reminders.",
    challenge:
      "Reception desks juggled paper registers and WhatsApp confirmations manually. Patients frequently forgot appointments, leaving costly doctor slots empty.",
    solution:
      "Shipped a responsive web & React Native scheduling suite featuring automated SMS reminders, structured visit logs, prescription uploads, and encrypted video consultations.",
    keyResult: "Adopted daily across 180+ partner clinics",
    metrics: [
      { value: "180+", label: "Active Clinics" },
      { value: "-41%", label: "No-Show Rate" },
      { value: "4.8★", label: "Staff Rating" },
    ],
    techStack: ["React Native", "Node.js", "MongoDB", "Firebase", "WebRTC"],
    quote: {
      text: "Our clinic coordinators learned the entire tablet flow in a single afternoon, and patients love the automatic reminders.",
      author: "Dr. Rohan Mehta",
      role: "Director of Care, MediSync",
    },
    image: medisyncImg,
  },
  {
    id: "brightpath-edtech",
    filter: "EdTech",
    industry: "EdTech",
    service: "Web Platform & LMS",
    title: "Rebuilding an Online Learning Hub for 25K+ Active Students",
    overview:
      "An EdTech team outgrew their stitched-together course tools, facing sluggish video dashboards and disconnected student progress reports.",
    client: "BrightPath Academy",
    timeline: "7 Weeks",
    teamSize: "3 Engineers",
    goal: "Unify live classes, recorded modules, quizzes, and certificates in one clean LMS.",
    challenge:
      "Students bounced between three separate portals for schedules, recordings, and assignments — generating hundreds of repetitive support emails weekly.",
    solution:
      "Built a unified React LMS with adaptive video playback, timed quiz grading, automated cohort notifications, and a crisp mentor analytics dashboard.",
    keyResult: "38% increase in course completion rates",
    metrics: [
      { value: "25K+", label: "Active Learners" },
      { value: "+38%", label: "Completion Rate" },
      { value: "-52%", label: "Support Tickets" },
    ],
    techStack: ["React.js", "Node.js", "MongoDB", "AWS S3", "Tailwind CSS"],
    quote: {
      text: "Putting classes, quizzes, and certificates under one roof immediately boosted student engagement and cut support load.",
      author: "Pooja Kulkarni",
      role: "Product Lead, BrightPath",
    },
    image: serviceWebBg,
  },
  {
    id: "docuwise-rag",
    filter: "AI & ML",
    industry: "AI & ML",
    service: "Applied AI Engineering",
    title: "Grounded Internal Knowledge Assistant Saving Hours Every Week",
    overview:
      "Support engineers wasted hours digging through hundreds of internal SOP PDFs, contracts, and release notes for routine customer answers.",
    client: "NexaDesk Software",
    timeline: "6 Weeks",
    teamSize: "2 Engineers",
    goal: "Deliver accurate, source-cited internal answers without risking private data leaks.",
    challenge:
      "Generic chatbots hallucinated outdated policies and lacked role-based access, making teams unwilling to rely on AI responses during live tickets.",
    solution:
      "Built a private RAG pipeline with Python FastAPI, pgvector semantic search, strict document chunk citations, and automated accuracy evaluation checks.",
    keyResult: "3x faster internal policy & troubleshooting lookups",
    metrics: [
      { value: "3x", label: "Faster Lookups" },
      { value: "94%", label: "Cited Accuracy" },
      { value: "100%", label: "Private Data" },
    ],
    techStack: ["Python", "FastAPI", "OpenAI API", "pgvector", "React.js"],
    quote: {
      text: "Every answer links directly to the exact policy paragraph — our engineers actually trust and use it daily.",
      author: "Siddharth Rao",
      role: "VP Engineering, NexaDesk",
    },
    image: hero3dImg,
  },
  {
    id: "cloudops-modernization",
    filter: "Cloud",
    industry: "Cloud",
    service: "Cloud & DevOps",
    title: "Trimming Monthly Cloud Spend by 37% While Doubling Reliability",
    overview:
      "Manual SSH deployments and oversized virtual machines created stressful release nights alongside steadily rising monthly infrastructure bills.",
    client: "CoreGrid Logistics",
    timeline: "5 Weeks",
    teamSize: "2 Engineers",
    goal: "Automate CI/CD pipelines, containerize workloads, and right-size cloud resources.",
    challenge:
      "Every production release risked downtime with no automated rollback. Unused test servers and missing CDN caching bloated monthly AWS invoices.",
    solution:
      "Containerized core services with Docker, built GitHub Actions pipelines with zero-downtime swaps, configured automated snapshots, and tuned caching rules.",
    keyResult: "Cut monthly cloud bill by 37% with automated releases",
    metrics: [
      { value: "-37%", label: "Cloud Bill" },
      { value: "99.95%", label: "Uptime SLA" },
      { value: "6 min", label: "Deploy Time" },
    ],
    techStack: ["AWS", "Docker", "GitHub Actions", "Nginx", "Cloudflare"],
    quote: {
      text: "Deployments went from a nervous Friday ritual to a boring six-minute button click — and our AWS bill dropped right away.",
      author: "Karan Malhotra",
      role: "CTO, CoreGrid Logistics",
    },
    image: aboutStudioImg,
  },
];

/* -------------------------------------------------------------------------- */
/*                           CASE STUDIES COMPONENT                           */
/* -------------------------------------------------------------------------- */

const CaseStudies = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedStudy, setSelectedStudy] = useState(null);

  useEffect(() => {
    if (!selectedStudy) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e) => {
      if (e.key === "Escape") setSelectedStudy(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [selectedStudy]);

  const filteredStudies = useMemo(() => {
    if (activeFilter === "All") return caseStudies;
    return caseStudies.filter((c) => c.filter === activeFilter);
  }, [activeFilter]);

  const showFeatured = activeFilter === "All";
  const featuredStudy = showFeatured
    ? caseStudies.find((c) => c.featured) || caseStudies[0]
    : null;
  const gridStudies = showFeatured
    ? filteredStudies.filter((c) => c.id !== featuredStudy.id)
    : filteredStudies;

  return (
    <div className="w-full bg-white text-slate-900">
      {/* 1. Centered 380px Page Hero Banner */}
      <section className="relative overflow-hidden border-b border-slate-200/80 min-h-[320px] sm:min-h-[350px] lg:h-[380px] flex items-center justify-center">
        <img
          src={heroBg}
          alt="Sernite architectural office atrium"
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
              <span className="text-slate-900 font-semibold">Case Studies</span>
            </nav>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50/95 backdrop-blur-sm border border-blue-200/80 text-blue-700 text-[10px] font-semibold uppercase tracking-[0.08em]">
              <BookOpen className="w-3 h-3 text-blue-600" />
              Proven Results
            </span>
          </div>

          <h1
            className="text-2xl sm:text-4xl lg:text-[42px] font-bold text-slate-950 tracking-[-0.02em] leading-[1.15]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Real Problems. Engineered Solutions.{" "}
            <span className="relative inline-block text-blue-700">
              Measurable Impact.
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
            Go beyond screenshots — see how Sernite broke down real business
            bottlenecks and delivered scalable software with measurable results.
          </p>
        </div>
      </section>

      {/* 2. Industry & Service Filter Bar */}
      <section className="sticky top-[72px] z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              {filterTabs.map((tab) => {
                const active = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveFilter(tab)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-all cursor-pointer ${
                      active
                        ? "bg-blue-600 text-white border-blue-600 shadow-[0_6px_14px_-6px_rgba(37,99,235,0.65)]"
                        : "bg-[#F8FAFC] text-slate-700 border-slate-200/90 hover:border-blue-300 hover:text-blue-700"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-semibold text-slate-500 shrink-0">
              Showing{" "}
              <span className="text-slate-900 font-bold">
                {filteredStudies.length}
              </span>{" "}
              {filteredStudies.length === 1 ? "story" : "stories"}
            </span>
          </div>
        </div>
      </section>

      {/* 3. Featured Case Study + 4. 2-Column Story Cards */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* 3. Featured Story Spotlight */}
          {featuredStudy && (
            <article className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#F8FAFC] via-white to-blue-50/40 border border-slate-200/90 hover:border-blue-300 hover:shadow-[0_24px_50px_-26px_rgba(37,99,235,0.28)] transition-all duration-200 grid grid-cols-1 lg:grid-cols-12 items-stretch mb-10">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
              />

              {/* Left Visual */}
              <div className="lg:col-span-6 p-3 sm:p-4 lg:p-5">
                <div className="relative h-full overflow-hidden rounded-2xl bg-slate-100 border border-slate-200/80">
                  <img
                    src={featuredStudy.image}
                    alt={featuredStudy.title}
                    className="w-full h-full aspect-[16/10] lg:aspect-auto lg:min-h-[320px] object-cover object-center block group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-600 text-white text-[10.5px] font-bold uppercase tracking-wider shadow-sm">
                    <Sparkles className="w-3 h-3" />
                    Featured Story
                  </span>
                  <span className="absolute bottom-3.5 left-3.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/95 backdrop-blur-md text-slate-800 border border-white/80 shadow-xs">
                    {featuredStudy.industry} · {featuredStudy.service}
                  </span>
                </div>
              </div>

              {/* Right Storytelling Panel */}
              <div className="lg:col-span-6 p-6 sm:p-8 lg:pl-4 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-3 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1 font-semibold text-blue-700">
                      <Building2 className="w-3.5 h-3.5" />
                      {featuredStudy.client}
                    </span>
                    <span aria-hidden="true">•</span>
                    <span className="inline-flex items-center gap-1 font-medium">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {featuredStudy.timeline}
                    </span>
                  </div>

                  <h2
                    className="text-2xl sm:text-[29px] font-bold text-slate-950 tracking-[-0.02em] leading-snug group-hover:text-blue-700 transition-colors"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {featuredStudy.title}
                  </h2>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {featuredStudy.overview}
                  </p>

                  {/* 3 Quick Metric Boxes */}
                  <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-3">
                    {featuredStudy.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl bg-white border border-slate-200/90 p-3 text-center shadow-2xs"
                      >
                        <p
                          className="text-lg sm:text-xl font-bold text-blue-700 tabular-nums"
                          style={{
                            fontFamily: "'Playfair Display', Georgia, serif",
                          }}
                        >
                          {m.value}
                        </p>
                        <p className="text-[10.5px] sm:text-[11px] font-semibold text-slate-500 mt-0.5 leading-tight">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-medium text-slate-500">
                    Challenge → Architecture → Results
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedStudy(featuredStudy)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-[0_8px_20px_-8px_rgba(37,99,235,0.6)] transition-all cursor-pointer"
                  >
                    Read Full Case Study
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* Section Heading for Grid */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-blue-700 mb-1">
                {showFeatured ? "More Client Stories" : activeFilter}
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {showFeatured
                  ? "Engineering Reports & Outcomes"
                  : `${activeFilter} Case Studies`}
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="self-start sm:self-auto inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors"
            >
              Browse visual portfolio
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 4. 2-Column Wide Story Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {gridStudies.map((study, idx) => (
              <article
                key={study.id}
                onClick={() => setSelectedStudy(study)}
                className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 hover:-translate-y-1 hover:shadow-[0_20px_42px_-22px_rgba(37,99,235,0.24)] transition-all duration-200 flex flex-col cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 z-10"
                />

                {/* Cover Thumbnail (16:9) */}
                <div className="p-3 pb-0">
                  <div className="relative overflow-hidden rounded-xl bg-slate-100 border border-slate-100">
                    <img
                      src={study.image}
                      alt={study.title}
                      className="w-full aspect-[16/9] object-cover object-center block group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/95 backdrop-blur-md text-slate-800 border border-white/80 shadow-xs">
                      {study.industry} • {study.service}
                    </span>
                    <span
                      className="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-slate-950/75 text-white text-xs font-bold backdrop-blur-sm tabular-nums"
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                      }}
                    >
                      0{showFeatured ? idx + 2 : idx + 1}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3
                      className="text-xl font-bold text-slate-950 group-hover:text-blue-700 transition-colors leading-snug"
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                      }}
                    >
                      {study.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] text-slate-600 leading-relaxed">
                      {study.overview}
                    </p>

                    {/* Key Result Highlight Strip */}
                    <div className="mt-4 flex items-center gap-2.5 rounded-xl bg-blue-50/70 border border-blue-100 px-3.5 py-2.5">
                      <span className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
                        <TrendingUp className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-[13px] font-bold text-blue-800">
                        {study.keyResult}
                      </span>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 text-xs font-medium text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {study.timeline}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-slate-400" />
                        {study.teamSize}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-700">
                      Read Story
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Bottom Dark-Slate CTA Banner */}
      <section className="py-12 sm:py-16 bg-[#F8FAFC] border-t border-slate-200/80">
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
                Partner With Sernite
              </span>
              <h2
                className="text-2xl sm:text-4xl font-bold text-white tracking-[-0.02em] leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Ready to turn your business challenge into a success story?
              </h2>
              <p className="mt-3 text-sm sm:text-[15.5px] text-slate-300 leading-relaxed">
                Share your goals and get a tailored architecture plan and
                estimate within 24 hours.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                  to="/request-quote"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-[0_10px_24px_-8px_rgba(37,99,235,0.75)] transition-all"
                >
                  Start a Project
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

      {/* 5. Case Study Detail Slide-Over Drawer */}
      {selectedStudy && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-drawer-title"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-slate-950/55 backdrop-blur-sm"
            onClick={() => setSelectedStudy(null)}
          />

          {/* Slide-Over Panel */}
          <div className="relative z-10 w-full max-w-2xl h-full bg-white shadow-2xl border-l border-slate-200 flex flex-col">
            {/* Sticky Drawer Top Bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200/80 bg-white/95 backdrop-blur-md shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <span className="px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-bold uppercase tracking-wider shrink-0">
                  {selectedStudy.industry}
                </span>
                <span className="text-xs font-medium text-slate-500 truncate">
                  {selectedStudy.service}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStudy(null)}
                aria-label="Close case study"
                className="w-9 h-9 rounded-full bg-[#F8FAFC] border border-slate-200 text-slate-600 hover:text-slate-950 hover:bg-slate-100 flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Story Content */}
            <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-6">
              {/* Hero Cover + Title */}
              <div>
                <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 mb-5">
                  <img
                    src={selectedStudy.image}
                    alt={selectedStudy.title}
                    className="w-full aspect-[16/9] object-cover object-center block"
                  />
                </div>
                <h2
                  id="case-study-drawer-title"
                  className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em] leading-snug"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {selectedStudy.title}
                </h2>
              </div>

              {/* 1. The Client & Overview */}
              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/85 p-5">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-700 mb-3">
                  <Target className="w-3.5 h-3.5" />
                  1. The Client &amp; Overview
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3.5">
                  <div className="rounded-xl bg-white border border-slate-200/80 px-3 py-2.5">
                    <p className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">
                      Client
                    </p>
                    <p className="text-xs font-bold text-slate-900 mt-0.5">
                      {selectedStudy.client}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200/80 px-3 py-2.5">
                    <p className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">
                      Timeline
                    </p>
                    <p className="text-xs font-bold text-slate-900 mt-0.5">
                      {selectedStudy.timeline}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200/80 px-3 py-2.5">
                    <p className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">
                      Team Size
                    </p>
                    <p className="text-xs font-bold text-slate-900 mt-0.5">
                      {selectedStudy.teamSize}
                    </p>
                  </div>
                </div>
                <p className="text-[13.5px] text-slate-700 leading-relaxed">
                  <span className="font-bold text-slate-950">Goal: </span>
                  {selectedStudy.goal}
                </p>
              </div>

              {/* 2. The Challenge */}
              <div className="rounded-2xl bg-white border border-slate-200/90 border-l-4 border-l-rose-400 p-5">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-700 mb-2">
                  <AlertCircle className="w-3.5 h-3.5" />
                  2. The Challenge
                </p>
                <p className="text-[13.5px] text-slate-700 leading-relaxed">
                  {selectedStudy.challenge}
                </p>
              </div>

              {/* 3. Our Solution */}
              <div className="rounded-2xl bg-blue-50/45 border border-blue-100 border-l-4 border-l-blue-600 p-5">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-700 mb-2">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  3. Our Solution
                </p>
                <p className="text-[13.5px] text-slate-800 leading-relaxed">
                  {selectedStudy.solution}
                </p>
              </div>

              {/* 4. Tech Stack Used */}
              <div>
                <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                  <Layers className="w-3.5 h-3.5 text-blue-600" />
                  4. Tech Stack Used
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedStudy.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-lg bg-[#F8FAFC] border border-slate-200/90 text-xs font-semibold text-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* 5. The Impact / Results */}
              <div className="space-y-4">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <TrendingUp className="w-3.5 h-3.5 text-blue-600" />
                  5. The Impact &amp; Results
                </p>

                <div className="grid grid-cols-3 gap-3">
                  {selectedStudy.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl bg-white border border-blue-100 p-4 text-center shadow-2xs"
                    >
                      <p
                        className="text-xl sm:text-2xl font-bold text-blue-700 tabular-nums"
                        style={{
                          fontFamily: "'Playfair Display', Georgia, serif",
                        }}
                      >
                        {m.value}
                      </p>
                      <p className="text-[11px] font-semibold text-slate-500 mt-0.5">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>

                <blockquote className="rounded-2xl bg-[#F8FAFC] border border-slate-200/85 p-5">
                  <Quote className="w-5 h-5 text-blue-200 mb-2" />
                  <p className="text-[13.5px] text-slate-700 leading-relaxed italic">
                    &ldquo;{selectedStudy.quote.text}&rdquo;
                  </p>
                  <footer className="mt-3 text-xs font-bold text-slate-900">
                    {selectedStudy.quote.author}{" "}
                    <span className="font-normal text-slate-500">
                      — {selectedStudy.quote.role}
                    </span>
                  </footer>
                </blockquote>
              </div>
            </div>

            {/* Sticky Bottom CTA */}
            <div className="px-6 py-4 border-t border-slate-200/80 bg-[#F8FAFC] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
              <p className="text-xs font-semibold text-slate-700">
                Want similar results for your business?
              </p>
              <Link
                to="/request-quote"
                onClick={() => setSelectedStudy(null)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-[0_8px_20px_-8px_rgba(37,99,235,0.6)] transition-all shrink-0"
              >
                Request a Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CaseStudies;
