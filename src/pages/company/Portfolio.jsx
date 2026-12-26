import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  ArrowRight,
  ChevronRight,
  Search,
  X,
  ExternalLink,
  CheckCircle2,
  Star,
  Quote,
  AlertCircle,
  Sparkles,
  Clock,
  Building2,
  Layers,
  RotateCcw,
} from "lucide-react";

import heroBg from "../../assets/about-studio.jpg";
import finpulseImg from "../../assets/project-finpulse.jpg";
import kartnestImg from "../../assets/project-kartnest.jpg";
import medisyncImg from "../../assets/project-medisync.jpg";
import serviceWebBg from "../../assets/service-web-bg.jpg";
import hero3dImg from "../../assets/hero-3d.jpg";
import contactHeroBg from "../../assets/contact-hero-bg.jpg";

/* -------------------------------------------------------------------------- */
/*                                 STATIC DATA                                */
/* -------------------------------------------------------------------------- */

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const categories = [
  "All",
  "Web Development",
  "Mobile Apps",
  "AI & ML",
  "E-commerce",
  "UI/UX",
  "CRM/ERP",
];

const impactStats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "30+", label: "Global Clients" },
  { value: "10+", label: "Tech Stacks" },
  { value: "99%", label: "On-Time Delivery" },
];

const fallbackProjects = [
  {
    _id: "finpulse",
    featured: true,
    title: "FinPulse Reconciliation Portal",
    category: "Web Development",
    industry: "FinTech",
    timeline: "8 Weeks",
    summary:
      "Unified financial operations platform replacing fragmented spreadsheets with automated daily merchant reconciliation, role-based approvals, and instant exports.",
    problem:
      "Finance teams spent 4+ hours every morning manually matching transaction sheets from multiple gateways, causing delayed settlements and reporting errors.",
    solution:
      "Built a secure MERN dashboard with automated validation queues, exception alerts, audit logs, and one-click CSV/PDF reports.",
    result: "64% faster daily reconciliation",
    techStack: ["React", "Node.js", "MongoDB", "AWS"],
    image: finpulseImg,
    liveUrl: "https://example.com",
  },
  {
    _id: "kartnest",
    title: "KartNest Mobile Storefront",
    category: "E-commerce",
    industry: "Retail & D2C",
    timeline: "7 Weeks",
    summary:
      "Mobile-first shopping experience featuring instant filtering, real-time inventory sync, and frictionless 2-step UPI & card checkout.",
    problem:
      "High mobile cart abandonment caused by slow category pages, clunky address forms, and out-of-sync warehouse stock counts.",
    solution:
      "Shipped a fast React storefront paired with Razorpay checkout, live stock reservation, and automated order tracking alerts.",
    result: "42% lift in mobile checkout",
    techStack: ["Next.js", "Node.js", "Razorpay"],
    image: kartnestImg,
    liveUrl: "https://example.com",
  },
  {
    _id: "medisync",
    title: "MediSync Telehealth Suite",
    category: "Mobile Apps",
    industry: "Healthcare",
    timeline: "9 Weeks",
    summary:
      "Tablet and mobile booking suite connecting clinics and patients with appointment reminders, digital notes, and encrypted video consultations.",
    problem:
      "Phone-only scheduling led to frequent missed visits, cluttered paper records, and long patient wait times across partner clinics.",
    solution:
      "Delivered a clean React Native & web portal with SMS reminders, structured visit logs, and instant teleconsult room links.",
    result: "Active across 180+ clinics",
    techStack: ["React Native", "Firebase", "Node.js"],
    image: medisyncImg,
    liveUrl: "https://example.com",
  },
  {
    _id: "deskflow",
    title: "DeskFlow Internal CRM",
    category: "CRM/ERP",
    industry: "B2B Services",
    timeline: "8 Weeks",
    summary:
      "Custom lead pipeline, quote tracker, and invoicing portal built specifically for a multi-branch consulting firm without per-seat fees.",
    problem:
      "Sales teams tracked inquiries across WhatsApp and spreadsheets while managers lacked real-time pipeline visibility.",
    solution:
      "Engineered a lean RBAC CRM uniting web inquiry capture, follow-up reminders, GST quotations, and executive revenue dashboards.",
    result: "50% less manual admin work",
    techStack: ["MERN", "PostgreSQL", "RBAC"],
    image: serviceWebBg,
    liveUrl: "",
  },
  {
    _id: "docuwise-ai",
    title: "DocuWise Knowledge Assistant",
    category: "AI & ML",
    industry: "Enterprise SaaS",
    timeline: "6 Weeks",
    summary:
      "Private RAG document assistant enabling operations teams to search SOPs, contracts, and policy PDFs with cited answers in seconds.",
    problem:
      "Support engineers wasted hours hunting across hundreds of internal PDFs and wiki pages for routine customer answers.",
    solution:
      "Deployed a Python FastAPI RAG pipeline with source citations, scoped document access, and clean embedded chat UI.",
    result: "3x faster internal lookups",
    techStack: ["Python", "OpenAI API", "FastAPI"],
    image: hero3dImg,
    liveUrl: "",
  },
  {
    _id: "velora-ux",
    title: "Velora Client Portal Redesign",
    category: "UI/UX",
    industry: "SaaS & Design",
    timeline: "5 Weeks",
    summary:
      "End-to-end UX audit, responsive Figma design system, and interactive prototype unifying 40+ dense operational screens.",
    problem:
      "New customers struggled through an outdated dashboard layout, creating heavy onboarding calls and repeat support tickets.",
    solution:
      "Created a calm component kit, simplified onboarding into three clear steps, and handed over token-ready Figma specs.",
    result: "38% fewer onboarding tickets",
    techStack: ["Figma", "Design Tokens", "Prototyping"],
    image: contactHeroBg,
    liveUrl: "",
  },
  {
    _id: "routeiq",
    title: "RouteIQ Fleet Dispatch Hub",
    category: "CRM/ERP",
    industry: "Logistics",
    timeline: "10 Weeks",
    summary:
      "Real-time dispatch board managing driver schedules, proof-of-delivery updates, and route exception notifications across hubs.",
    problem:
      "Dispatchers relied on phone calls to confirm vehicle status, delaying customer ETAs and inflating fuel idle time.",
    solution:
      "Built a web dispatch console synced with mobile driver check-ins, automated delay alerts, and trip cost reporting.",
    result: "29% faster dispatch cycles",
    techStack: ["React", "Express", "MongoDB"],
    image: finpulseImg,
    liveUrl: "",
  },
  {
    _id: "pulsefit-app",
    title: "PulseFit Member Companion",
    category: "Mobile Apps",
    industry: "Health & Fitness",
    timeline: "7 Weeks",
    summary:
      "Cross-platform app for class bookings, attendance QR check-ins, personalized workout logs, and renewal reminders.",
    problem:
      "Fitness studios lost renewals due to clunky booking spreadsheets and missed payment follow-ups.",
    solution:
      "Launched a crisp Android & iOS companion with push alerts, instant QR check-in, and subscription management.",
    result: "4.8★ member satisfaction",
    techStack: ["Flutter", "Firebase", "Stripe"],
    image: medisyncImg,
    liveUrl: "",
  },
  {
    _id: "smartcart-ai",
    title: "SmartCart Product Discovery",
    category: "AI & ML",
    industry: "E-commerce",
    timeline: "5 Weeks",
    summary:
      "Semantic product search and intent-aware recommendations plugged directly into a high-volume multi-brand catalog.",
    problem:
      "Keyword-only search returned irrelevant results whenever shoppers used everyday phrases or typos.",
    solution:
      "Integrated vector search, smart fallback filters, and live click-through telemetry into the storefront API.",
    result: "26% higher search conversion",
    techStack: ["Python", "pgvector", "Next.js"],
    image: kartnestImg,
    liveUrl: "",
  },
];

const testimonials = [
  {
    quote:
      "Sernite turned our messy reconciliation spreadsheets into a clean portal our finance team actually enjoys using every single day.",
    name: "Ankit Verma",
    role: "Head of Operations",
    company: "FinPulse Technologies",
    projectTag: "FinPulse Portal",
    rating: "5.0",
    date: "Oct 2026",
    initials: "AV",
  },
  {
    quote:
      "Clear weekly demos, zero fluff, and spotless code handoff. Our mobile checkout conversion jumped within the first month of launch.",
    name: "Meera Nair",
    role: "Co-Founder",
    company: "KartNest Retail",
    projectTag: "KartNest Storefront",
    rating: "5.0",
    date: "Aug 2026",
    initials: "MN",
  },
  {
    quote:
      "Our clinic staff picked up the new booking suite in a single afternoon. Missed appointments dropped noticeably within weeks.",
    name: "Dr. Rohan Mehta",
    role: "Director of Care",
    company: "MediSync Health",
    projectTag: "MediSync Suite",
    rating: "4.9",
    date: "Jul 2026",
    initials: "RM",
  },
];

/* -------------------------------------------------------------------------- */
/*                             PORTFOLIO COMPONENT                            */
/* -------------------------------------------------------------------------- */

const Portfolio = () => {
  const [projects, setProjects] = useState(fallbackProjects);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);

  // Pull live projects from MongoDB API when backend is available
  useEffect(() => {
    let ignore = false;
    axios
      .get(`${API_BASE_URL}/projects`)
      .then((res) => {
        const list = Array.isArray(res.data)
          ? res.data
          : Array.isArray(res.data?.projects)
            ? res.data.projects
            : [];
        if (!ignore && list.length > 0) {
          const normalized = list.map((p, idx) => ({
            _id: p._id || `proj-${idx}`,
            featured: Boolean(p.featured || idx === 0),
            title: p.title || "Untitled Project",
            category: p.category || "Web Development",
            industry: p.industry || "Technology",
            timeline: p.timeline || "6–8 Weeks",
            summary: p.description || p.summary || "",
            problem:
              p.problem ||
              "Needed a reliable, scalable digital solution tailored to business workflows.",
            solution:
              p.solution ||
              "Engineered a clean, responsive full-stack product with clear admin controls.",
            result: p.result || "Delivered on time & production ready",
            techStack: Array.isArray(p.techStack)
              ? p.techStack
              : typeof p.techStack === "string"
                ? p.techStack.split(",").map((s) => s.trim()).filter(Boolean)
                : ["React", "Node.js", "MongoDB"],
            image: p.image || finpulseImg,
            liveUrl: p.liveUrl || "",
          }));
          setProjects(normalized);
        }
      })
      .catch(() => {
        // Keep curated fallback showcase when backend isn't running
      });
    return () => {
      ignore = true;
    };
  }, []);

  // Close modal on Escape & lock scroll while modal is open
  useEffect(() => {
    if (!selectedProject) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [selectedProject]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      const catMatch =
        activeCategory === "All" ||
        p.category.toLowerCase() === activeCategory.toLowerCase();
      if (!catMatch) return false;
      if (!q) return true;
      const inTitle = p.title.toLowerCase().includes(q);
      const inIndustry = (p.industry || "").toLowerCase().includes(q);
      const inSummary = (p.summary || "").toLowerCase().includes(q);
      const inStack = (p.techStack || []).some((t) =>
        t.toLowerCase().includes(q)
      );
      return inTitle || inIndustry || inSummary || inStack;
    });
  }, [projects, activeCategory, searchQuery]);

  const showSpotlight =
    activeCategory === "All" && searchQuery.trim() === "" && filteredProjects.length > 0;

  const featuredProject = showSpotlight
    ? filteredProjects.find((p) => p.featured) || filteredProjects[0]
    : null;

  const gridProjects = showSpotlight
    ? filteredProjects.filter((p) => p._id !== featuredProject._id)
    : filteredProjects;

  const resetFilters = () => {
    setActiveCategory("All");
    setSearchQuery("");
  };

  return (
    <div className="w-full bg-white text-slate-900">
      {/* 1. Centered 380px Page Hero Banner */}
      <section className="relative overflow-hidden border-b border-slate-200/80 min-h-[320px] sm:min-h-[350px] lg:h-[380px] flex items-center justify-center">
        <img
          src={heroBg}
          alt="Sernite software engineering studio"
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
              <span className="text-slate-900 font-semibold">Portfolio</span>
            </nav>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50/95 backdrop-blur-sm border border-blue-200/80 text-blue-700 text-[10px] font-semibold uppercase tracking-[0.08em]">
              <Layers className="w-3 h-3 text-blue-600" />
              Our Work
            </span>
          </div>

          <h1
            className="text-2xl sm:text-4xl lg:text-[44px] font-bold text-slate-950 tracking-[-0.02em] leading-[1.15]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Digital Products We&apos;ve{" "}
            <span className="relative inline-block text-blue-700">
              Built &amp; Scaled.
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
            From early-stage startups to growing enterprises, explore a curated
            selection of web, mobile, cloud, and AI products engineered by
            Sernite.
          </p>

          {/* Compact Impact Strip */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            {impactStats.map((s) => (
              <span
                key={s.label}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/80 text-[11.5px] font-medium text-slate-600 shadow-2xs"
              >
                <span className="font-bold text-blue-700">{s.value}</span>
                <span>{s.label}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Interactive Filter & Search Bar */}
      <section className="sticky top-[72px] z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Category Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
              {categories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-all cursor-pointer ${
                      active
                        ? "bg-blue-600 text-white border-blue-600 shadow-[0_6px_14px_-6px_rgba(37,99,235,0.65)]"
                        : "bg-[#F8FAFC] text-slate-700 border-slate-200/90 hover:border-blue-300 hover:text-blue-700"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-64 shrink-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects or tech..."
                aria-label="Search projects"
                className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200/90 pl-9 pr-8 py-2 text-xs sm:text-[13px] text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Spotlight + 4. Main Portfolio Grid */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Row with live result count */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-700 mb-1">
                {activeCategory === "All" ? "Selected Showcase" : activeCategory}
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {showSpotlight
                  ? "Featured Case Study & Recent Work"
                  : `Showing ${filteredProjects.length} ${
                      filteredProjects.length === 1 ? "Project" : "Projects"
                    }`}
              </h2>
            </div>

            {(activeCategory !== "All" || searchQuery) && (
              <button
                type="button"
                onClick={resetFilters}
                className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 bg-[#F8FAFC] border border-slate-200 hover:text-blue-700 hover:border-blue-200 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Filters
              </button>
            )}
          </div>

          {/* 3. Featured Project Spotlight */}
          {featuredProject && (
            <article className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#F8FAFC] via-white to-blue-50/40 border border-slate-200/90 hover:border-blue-300 hover:shadow-[0_24px_50px_-26px_rgba(37,99,235,0.28)] transition-all duration-200 grid grid-cols-1 lg:grid-cols-12 items-stretch mb-8">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
              />

              {/* Left Image */}
              <div className="lg:col-span-6 p-3 sm:p-4 lg:p-5">
                <div className="relative h-full overflow-hidden rounded-2xl bg-slate-100 border border-slate-200/80">
                  <img
                    src={featuredProject.image}
                    alt={featuredProject.title}
                    className="w-full h-full aspect-[16/10] lg:aspect-auto lg:min-h-[300px] object-cover object-center block group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-600 text-white text-[10.5px] font-bold uppercase tracking-wider shadow-sm">
                    <Sparkles className="w-3 h-3" />
                    Featured Project
                  </span>
                  <span className="absolute bottom-3.5 left-3.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/95 backdrop-blur-md text-slate-800 border border-white/80 shadow-xs">
                    {featuredProject.industry}
                  </span>
                </div>
              </div>

              {/* Right Content */}
              <div className="lg:col-span-6 p-6 sm:p-8 lg:pl-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[10.5px] font-bold uppercase tracking-wider">
                      {featuredProject.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                      <Clock className="w-3.5 h-3.5 text-blue-600" />
                      {featuredProject.timeline}
                    </span>
                  </div>

                  <h3
                    className="text-2xl sm:text-[28px] font-bold text-slate-950 tracking-[-0.015em] leading-snug group-hover:text-blue-700 transition-colors"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {featuredProject.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {featuredProject.summary}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {featuredProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-white border border-slate-200/90 text-[11.5px] font-semibold text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Highlighted Result */}
                  <div className="mt-5 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-50 border border-blue-100 text-xs sm:text-[13px] font-semibold text-blue-700">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>{featuredProject.result}</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/70 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(featuredProject)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-[0_8px_20px_-8px_rgba(37,99,235,0.6)] transition-all cursor-pointer"
                  >
                    View Case Study
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  {featuredProject.liveUrl && (
                    <a
                      href={featuredProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:border-blue-200 hover:text-blue-700 transition-colors"
                    >
                      Live Preview
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          )}

          {/* 4. Main Portfolio Grid */}
          {gridProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {gridProjects.map((proj) => (
                <article
                  key={proj._id}
                  onClick={() => setSelectedProject(proj)}
                  className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_-20px_rgba(37,99,235,0.24)] transition-all duration-200 flex flex-col cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-600 to-sky-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 z-10"
                  />

                  {/* Inset Thumbnail */}
                  <div className="p-2.5 pb-0">
                    <div className="relative overflow-hidden rounded-xl bg-slate-100 border border-slate-100">
                      <img
                        src={proj.image}
                        alt={proj.title}
                        className="w-full aspect-[16/10] object-cover object-center block group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg text-[10.5px] font-semibold bg-white/95 backdrop-blur-md text-slate-800 border border-white/80 shadow-xs">
                        {proj.category}
                      </span>
                      <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-slate-950/75 text-white backdrop-blur-sm">
                        {proj.industry}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-[16.5px] font-bold text-slate-950 group-hover:text-blue-700 transition-colors leading-snug">
                        {proj.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] text-slate-600 leading-relaxed line-clamp-2">
                        {proj.summary}
                      </p>

                      {/* 3 Tech Tags */}
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {proj.techStack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-md bg-[#F8FAFC] border border-slate-200/80 text-[11px] font-semibold text-slate-600"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Footer Links */}
                    <div
                      className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {proj.liveUrl ? (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-blue-700 transition-colors"
                        >
                          Live Preview
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate max-w-[140px]">
                            {proj.result}
                          </span>
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedProject(proj)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:text-blue-800 cursor-pointer shrink-0"
                      >
                        Details
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 py-14 px-6 text-center">
              <p className="text-base font-bold text-slate-900">
                No projects match &ldquo;{searchQuery || activeCategory}&rdquo;
              </p>
              <p className="text-sm text-slate-600 mt-1">
                Try switching categories or clearing your search keyword.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Show All Projects
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 6. Client Trust / Reviews Section */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-9">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-2.5">
                Client Feedback
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Verified Client Reviews
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Real feedback from product and operations leaders after launch.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Overall Rating Summary Pill */}
              <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white border border-slate-200/90 shadow-xs">
                <div className="flex items-baseline gap-1">
                  <span
                    className="text-xl font-bold text-slate-950 tabular-nums"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    4.9
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    /5.0
                  </span>
                </div>
                <span className="w-px h-6 bg-slate-200" aria-hidden="true" />
                <div>
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-[11px] font-medium text-slate-500 mt-0.5">
                    30+ verified clients
                  </p>
                </div>
              </div>

              <Link
                to="/testimonials"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-blue-700 bg-white border border-slate-200 hover:border-blue-200 hover:bg-blue-50/60 transition-colors"
              >
                All Reviews
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <blockquote
                key={t.name}
                className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200/90 p-6 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_36px_-20px_rgba(37,99,235,0.22)] transition-all duration-200 flex flex-col justify-between"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                />

                <div>
                  {/* Stars + Numeric Rating + Quote Mark */}
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <div className="inline-flex items-center gap-2">
                      <div className="flex items-center gap-0.5 text-amber-400">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star key={n} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                      <span className="px-1.5 py-0.5 rounded-md bg-amber-50 border border-amber-100 text-[11px] font-bold text-amber-700 tabular-nums">
                        {t.rating}
                      </span>
                    </div>
                    <Quote className="w-6 h-6 text-blue-100 group-hover:text-blue-200 transition-colors shrink-0" />
                  </div>

                  {/* Linked Project Tag */}
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-100 text-[10.5px] font-bold text-blue-700 mb-3">
                    {t.projectTag}
                  </span>

                  <p className="text-[14px] text-slate-700 leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-xs">
                      {t.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-950 truncate">
                        {t.name}
                      </p>
                      <p className="text-[11.5px] text-slate-500 truncate">
                        {t.role}, {t.company}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end shrink-0 gap-1">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-100 text-[10px] font-semibold text-emerald-700">
                      <CheckCircle2 className="w-3 h-3" />
                      Verified
                    </span>
                    <span className="text-[10.5px] font-medium text-slate-400">
                      {t.date}
                    </span>
                  </div>
                </div>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Bottom Call-to-Action Banner */}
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
                Start Your Project
              </span>
              <h2
                className="text-2xl sm:text-4xl font-bold text-white tracking-[-0.02em] leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Have a project in mind? Let&apos;s make it our next success
                story.
              </h2>
              <p className="mt-3 text-sm sm:text-[15.5px] text-slate-300 leading-relaxed">
                Tell us what you&apos;re building and get a clear roadmap and
                estimate within 24 hours.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                  to="/request-quote"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-[0_10px_24px_-8px_rgba(37,99,235,0.75)] transition-all"
                >
                  Request a Quote
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-white/10 hover:bg-white/18 border border-white/20 transition-colors"
                >
                  Explore Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Project Detail Quick-Preview Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          />

          {/* Modal Card */}
          <div className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-slate-200/80">
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 text-slate-700 hover:text-slate-950 hover:bg-white flex items-center justify-center shadow-sm cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header Image */}
            <div className="relative overflow-hidden bg-slate-100">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full aspect-[16/8] object-cover object-center block"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-blue-600 text-white shadow-sm">
                  {selectedProject.category}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/95 text-slate-800">
                  <Building2 className="w-3 h-3 text-blue-600" />
                  {selectedProject.industry}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/95 text-slate-800">
                  <Clock className="w-3 h-3 text-blue-600" />
                  {selectedProject.timeline}
                </span>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h2
                  id="portfolio-modal-title"
                  className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {selectedProject.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {selectedProject.summary}
                </p>

                <div className="mt-3.5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-blue-50 border border-blue-100 text-xs font-semibold text-blue-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  Key Impact: {selectedProject.result}
                </div>
              </div>

              {/* Problem → Solution */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/80 border-l-4 border-l-rose-400 p-4">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-700 mb-1.5">
                    <AlertCircle className="w-3.5 h-3.5" />
                    The Problem
                  </p>
                  <p className="text-[13px] text-slate-700 leading-relaxed">
                    {selectedProject.problem}
                  </p>
                </div>

                <div className="rounded-xl bg-blue-50/45 border border-blue-100 border-l-4 border-l-blue-600 p-4">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-700 mb-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Our Solution
                  </p>
                  <p className="text-[13px] text-slate-700 leading-relaxed">
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                  Technologies Used
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200/90 text-xs font-semibold text-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                {selectedProject.liveUrl ? (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 bg-[#F8FAFC] border border-slate-200 hover:border-blue-200 hover:text-blue-700 transition-colors"
                  >
                    Live Preview
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <span className="text-xs font-medium text-slate-400">
                    Internal enterprise deployment
                  </span>
                )}

                <Link
                  to="/request-quote"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-[0_8px_20px_-8px_rgba(37,99,235,0.6)] transition-all"
                >
                  Request a Similar Project
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Portfolio;
