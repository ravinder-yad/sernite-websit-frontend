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
  FolderGit2,
  Calendar,
  Clock,
  Building2,
  RotateCcw,
  Layers,
  ShieldCheck,
  Activity,
  Cpu,
  Code2,
} from "lucide-react";

import heroBg from "../../assets/service-web-bg.jpg";
import finpulseImg from "../../assets/project-finpulse.jpg";
import kartnestImg from "../../assets/project-kartnest.jpg";
import medisyncImg from "../../assets/project-medisync.jpg";
import hero3dImg from "../../assets/hero-3d.jpg";
import aboutStudioImg from "../../assets/about-studio.jpg";
import contactHeroBg from "../../assets/contact-hero-bg.jpg";

/* -------------------------------------------------------------------------- */
/*                                 STATIC DATA                                */
/* -------------------------------------------------------------------------- */

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const statusOptions = ["All", "Live", "Completed", "In Progress"];

const categoryOptions = [
  "All Categories",
  "Web",
  "Mobile",
  "AI/ML",
  "Cloud",
  "E-commerce",
  "CRM/ERP",
];

const statusStyles = {
  Live: {
    pill: "bg-emerald-50 border-emerald-200/90 text-emerald-700",
    dot: "bg-emerald-500 animate-pulse",
  },
  Completed: {
    pill: "bg-blue-50 border-blue-200/90 text-blue-700",
    dot: "bg-blue-600",
  },
  "In Progress": {
    pill: "bg-amber-50 border-amber-200/90 text-amber-700",
    dot: "bg-amber-500",
  },
};

const fallbackProjects = [
  {
    _id: "finpulse-api",
    title: "FinPulse Reconciliation Hub",
    category: "Web",
    status: "Live",
    year: "2026",
    timeline: "8 Weeks",
    clientType: "Enterprise",
    description:
      "Full-stack merchant settlement dashboard automating daily CSV parsing, discrepancy flagging, and audited PDF reporting.",
    techStack: ["React", "Node.js", "MongoDB", "Tailwind"],
    deliverables: ["UI/UX Design", "REST API", "Admin Panel", "AWS Deploy"],
    features: [
      "Automated daily gateway CSV validation queue",
      "Role-based approvals with immutable audit history",
      "One-click reconciliation exports in CSV & PDF",
      "Real-time mismatch summary alerts for finance ops",
    ],
    image: finpulseImg,
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
  {
    _id: "kartnest-store",
    title: "KartNest Headless Storefront",
    category: "E-commerce",
    status: "Live",
    year: "2026",
    timeline: "7 Weeks",
    clientType: "Startup",
    description:
      "High-speed D2C storefront featuring live SKU reservation, smart filters, and a streamlined 2-step UPI & card checkout.",
    techStack: ["Next.js", "Express", "MongoDB", "Razorpay"],
    deliverables: ["Storefront UI", "Payment API", "Inventory Sync", "Hosting"],
    features: [
      "Instant category & price-range filtering on mobile",
      "Razorpay UPI, card, and COD checkout verification",
      "Automated GST invoice PDF generation per order",
      "Redis-backed catalog caching for festive spikes",
    ],
    image: kartnestImg,
    liveUrl: "https://example.com",
    repoUrl: "",
  },
  {
    _id: "medisync-suite",
    title: "MediSync Clinic Scheduler",
    category: "Mobile",
    status: "Completed",
    year: "2026",
    timeline: "9 Weeks",
    clientType: "Enterprise",
    description:
      "Cross-platform tablet and web scheduling system connecting doctors, reception desks, and patients with automated reminders.",
    techStack: ["React Native", "Node.js", "Firebase", "WebRTC"],
    deliverables: ["Mobile App", "Backend API", "Web Console", "Play Store"],
    features: [
      "Live slot calendar with conflict prevention across clinics",
      "Automated SMS & push reminders reducing missed visits",
      "Encrypted video consultation room links for telehealth",
      "Structured patient history notes synced in real time",
    ],
    image: medisyncImg,
    liveUrl: "https://example.com",
    repoUrl: "",
  },
  {
    _id: "docuwise-rag",
    title: "DocuWise RAG Engine",
    category: "AI/ML",
    status: "Live",
    year: "2026",
    timeline: "6 Weeks",
    clientType: "Startup",
    description:
      "Private enterprise knowledge assistant enabling teams to query SOPs, PDFs, and contracts with accurate paragraph citations.",
    techStack: ["Python", "FastAPI", "OpenAI API", "pgvector"],
    deliverables: ["RAG Pipeline", "FastAPI Service", "Chat Widget", "Eval Suite"],
    features: [
      "Chunk-level semantic search across uploaded internal PDFs",
      "Source citations linked directly to document sections",
      "Role-scoped index isolation for private departments",
      "Automated latency and token-cost tracking logs",
    ],
    image: hero3dImg,
    liveUrl: "",
    repoUrl: "https://github.com",
  },
  {
    _id: "deskflow-crm",
    title: "DeskFlow Custom CRM",
    category: "CRM/ERP",
    status: "Completed",
    year: "2025",
    timeline: "8 Weeks",
    clientType: "Enterprise",
    description:
      "Role-based sales pipeline, follow-up reminder board, and quotation engine replacing scattered spreadsheets across branches.",
    techStack: ["React", "Express", "PostgreSQL", "JWT"],
    deliverables: ["UI/UX", "Backend API", "RBAC Auth", "Data Migration"],
    features: [
      "Kanban lead pipeline synced directly with web forms",
      "Automated follow-up tasks and deal stage notifications",
      "Branded quotation builder with approval routing",
      "Executive revenue dashboard with CSV exports",
    ],
    image: aboutStudioImg,
    liveUrl: "",
    repoUrl: "",
  },
  {
    _id: "coregrid-cloud",
    title: "CoreGrid DevOps Migration",
    category: "Cloud",
    status: "Completed",
    year: "2025",
    timeline: "5 Weeks",
    clientType: "Enterprise",
    description:
      "Containerized AWS migration with automated GitHub Actions CI/CD pipelines, auto-scaling, and right-sized compute alerts.",
    techStack: ["AWS", "Docker", "GitHub Actions", "Nginx"],
    deliverables: ["Infra Setup", "Dockerfiles", "CI/CD Pipeline", "Runbooks"],
    features: [
      "Zero-downtime staging to production release workflows",
      "Automated daily encrypted database snapshots",
      "Cloudflare CDN caching & SSL auto-renewal",
      "Real-time uptime & monthly budget anomaly alerts",
    ],
    image: heroBg,
    liveUrl: "",
    repoUrl: "https://github.com",
  },
  {
    _id: "brightpath-lms",
    title: "BrightPath Cohort LMS",
    category: "Web",
    status: "In Progress",
    year: "2026",
    timeline: "7 Weeks",
    clientType: "Startup",
    description:
      "Unified student learning portal combining live class schedules, recorded lessons, timed quizzes, and certificate generation.",
    techStack: ["React", "Node.js", "MongoDB", "AWS S3"],
    deliverables: ["Frontend App", "Video Storage", "Quiz Engine", "Mentor Panel"],
    features: [
      "Cohort calendar with instant class join links",
      "Progress tracking bars and timed quiz grading",
      "Auto-generated verifiable PDF course certificates",
      "Mentor dashboard highlighting inactive learners",
    ],
    image: contactHeroBg,
    liveUrl: "",
    repoUrl: "",
  },
  {
    _id: "pulsefit-mobile",
    title: "PulseFit Studio App",
    category: "Mobile",
    status: "In Progress",
    year: "2026",
    timeline: "7 Weeks",
    clientType: "Startup",
    description:
      "Android & iOS member companion for studio class booking, instant QR check-in, workout logs, and subscription renewals.",
    techStack: ["Flutter", "Firebase", "Stripe", "Node.js"],
    deliverables: ["Android Build", "iOS Build", "QR Scanner", "Admin Sync"],
    features: [
      "One-tap studio session booking & waitlist alerts",
      "Fast QR attendance scanning at reception",
      "Personal workout history and milestone streaks",
      "Automated membership renewal push reminders",
    ],
    image: medisyncImg,
    liveUrl: "",
    repoUrl: "",
  },
  {
    _id: "routeiq-erp",
    title: "RouteIQ Dispatch Board",
    category: "CRM/ERP",
    status: "Live",
    year: "2025",
    timeline: "10 Weeks",
    clientType: "Enterprise",
    description:
      "Real-time fleet dispatch and proof-of-delivery web suite connecting warehouse managers, drivers, and customer ETA feeds.",
    techStack: ["React", "Express", "MongoDB", "Socket.io"],
    deliverables: ["Dispatch UI", "Realtime API", "Driver Sync", "Reporting"],
    features: [
      "Live trip board with instant delay exception alerts",
      "Photo proof-of-delivery uploads from mobile drivers",
      "Trip fuel & turn-around cost summary analytics",
      "Multi-hub role permissions and vendor exports",
    ],
    image: finpulseImg,
    liveUrl: "https://example.com",
    repoUrl: "",
  },
];

const engineeringStats = [
  { value: "50+", label: "Total Projects", icon: Code2 },
  { value: "99.9%", label: "Average Uptime", icon: Activity },
  { value: "15+", label: "Technologies Used", icon: Cpu },
  { value: "100%", label: "Responsive & Tested", icon: ShieldCheck },
];

const GitHubMiniIcon = () => (
  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
  </svg>
);

/* -------------------------------------------------------------------------- */
/*                           OUR PROJECTS COMPONENT                           */
/* -------------------------------------------------------------------------- */

const OurProjects = () => {
  const [projects, setProjects] = useState(fallbackProjects);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [selectedProject, setSelectedProject] = useState(null);

  // Pull live project directory records from MongoDB API when available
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
            title: p.title || "Untitled Project",
            category: p.category || "Web",
            status: statusStyles[p.status] ? p.status : "Completed",
            year: p.year || "2026",
            timeline: p.timeline || "6–8 Weeks",
            clientType: p.clientType || "Startup",
            description: p.description || p.summary || "",
            techStack: Array.isArray(p.techStack)
              ? p.techStack
              : typeof p.techStack === "string"
                ? p.techStack.split(",").map((s) => s.trim()).filter(Boolean)
                : ["React", "Node.js", "MongoDB"],
            deliverables: Array.isArray(p.deliverables) && p.deliverables.length
              ? p.deliverables
              : ["UI/UX Design", "Backend API", "Admin Panel", "Deployment"],
            features: Array.isArray(p.features) && p.features.length
              ? p.features
              : [
                  "Clean responsive interface across mobile and desktop",
                  "Modular REST API architecture with validation",
                  "Secure role-based authentication & admin controls",
                ],
            image: p.image || finpulseImg,
            liveUrl: p.liveUrl || "",
            repoUrl: p.repoUrl || p.githubUrl || "",
          }));
          setProjects(normalized);
        }
      })
      .catch(() => {
        // Keep curated fallback directory when backend isn't running
      });
    return () => {
      ignore = true;
    };
  }, []);

  // Modal Escape key & scroll lock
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
      const statusMatch = statusFilter === "All" || p.status === statusFilter;
      const catMatch =
        categoryFilter === "All Categories" ||
        p.category.toLowerCase().includes(categoryFilter.toLowerCase());
      if (!statusMatch || !catMatch) return false;
      if (!q) return true;
      const inTitle = p.title.toLowerCase().includes(q);
      const inDesc = (p.description || "").toLowerCase().includes(q);
      const inStack = (p.techStack || []).some((t) =>
        t.toLowerCase().includes(q)
      );
      return inTitle || inDesc || inStack;
    });
  }, [projects, searchQuery, statusFilter, categoryFilter]);

  const hasFilters =
    searchQuery.trim() !== "" ||
    statusFilter !== "All" ||
    categoryFilter !== "All Categories";

  const resetFilters = () => {
    setSearchQuery("");
    setStatusFilter("All");
    setCategoryFilter("All Categories");
  };

  return (
    <div className="w-full bg-white text-slate-900">
      {/* 1. Centered 380px Page Hero Banner */}
      <section className="relative overflow-hidden border-b border-slate-200/80 min-h-[320px] sm:min-h-[350px] lg:h-[380px] flex items-center justify-center">
        <img
          src={heroBg}
          alt="Sernite engineering studio workspace"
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
              <span className="text-slate-900 font-semibold">Our Projects</span>
            </nav>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50/95 backdrop-blur-sm border border-blue-200/80 text-blue-700 text-[10px] font-semibold uppercase tracking-[0.08em]">
              <FolderGit2 className="w-3 h-3 text-blue-600" />
              Project Directory
            </span>
          </div>

          <h1
            className="text-2xl sm:text-4xl lg:text-[42px] font-bold text-slate-950 tracking-[-0.02em] leading-[1.15]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Explore Our Live &amp; Delivered{" "}
            <span className="relative inline-block text-blue-700">
              Engineering Projects.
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
            A structured directory of web platforms, mobile apps, cloud
            backends, and AI tools designed, engineered, and shipped by Sernite.
          </p>
        </div>
      </section>

      {/* 2. Search, Status Filter & Category Toolbar */}
      <section className="sticky top-[72px] z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title or tech (React, Node...)"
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

            {/* Status Pills + Category Select */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:pb-0">
                {statusOptions.map((st) => {
                  const active = statusFilter === st;
                  const style = statusStyles[st];
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-all cursor-pointer ${
                        active
                          ? "bg-blue-600 text-white border-blue-600 shadow-[0_6px_14px_-6px_rgba(37,99,235,0.65)]"
                          : "bg-[#F8FAFC] text-slate-700 border-slate-200/90 hover:border-blue-300 hover:text-blue-700"
                      }`}
                    >
                      {style && !active && (
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${style.dot}`}
                        />
                      )}
                      {st}
                    </button>
                  );
                })}
              </div>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                aria-label="Filter by category"
                className="rounded-xl bg-[#F8FAFC] border border-slate-200/90 px-3 py-1.5 text-xs font-semibold text-slate-700 focus:bg-white focus:outline-none focus:border-blue-500 cursor-pointer"
              >
                {categoryOptions.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Projects Directory Grid */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-blue-700 mb-1">
                Technical Index
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Showing {filteredProjects.length}{" "}
                {filteredProjects.length === 1 ? "Project" : "Projects"}
              </h2>
            </div>

            {hasFilters && (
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

          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {filteredProjects.map((proj) => {
                const badge =
                  statusStyles[proj.status] || statusStyles.Completed;
                return (
                  <article
                    key={proj._id}
                    className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_-20px_rgba(37,99,235,0.22)] transition-all duration-200 flex flex-col"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-600 to-sky-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 z-10"
                    />

                    {/* Top Meta Header (Category + Status) */}
                    <div className="px-4 pt-4 pb-3 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200/80 text-[11px] font-bold text-slate-700">
                        <Layers className="w-3 h-3 text-blue-600" />
                        {proj.category}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10.5px] font-bold ${badge.pill}`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${badge.dot}`}
                        />
                        {proj.status}
                      </span>
                    </div>

                    {/* Framed Thumbnail */}
                    <div className="px-4">
                      <div
                        onClick={() => setSelectedProject(proj)}
                        className="relative overflow-hidden rounded-xl bg-slate-100 border border-slate-100 cursor-pointer"
                      >
                        <img
                          src={proj.image}
                          alt={proj.title}
                          className="w-full aspect-[16/9] object-cover object-center block group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>

                    {/* Body */}
                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3
                          onClick={() => setSelectedProject(proj)}
                          className="text-[16.5px] font-bold text-slate-950 group-hover:text-blue-700 transition-colors leading-snug cursor-pointer"
                        >
                          {proj.title}
                        </h3>
                        <p className="mt-1.5 text-[13px] text-slate-600 leading-relaxed line-clamp-2">
                          {proj.description}
                        </p>

                        {/* Tech Stack Pills */}
                        <div className="mt-3.5 flex flex-wrap gap-1.5">
                          {proj.techStack.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 rounded-md bg-blue-50/70 border border-blue-100 text-[11px] font-semibold text-blue-700"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        {/* Quick Meta Row */}
                        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-[11.5px] font-medium text-slate-500">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-slate-400" />
                            {proj.year}
                            <span aria-hidden="true">•</span>
                            <Clock className="w-3.5 h-3.5 text-slate-400" />
                            {proj.timeline}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-slate-600">
                            <Building2 className="w-3 h-3 text-slate-400" />
                            {proj.clientType}
                          </span>
                        </div>

                        {/* Bottom Action Buttons */}
                        <div className="mt-3.5 flex items-center gap-2">
                          {proj.liveUrl ? (
                            <a
                              href={proj.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-800 bg-[#F8FAFC] border border-slate-200 hover:border-blue-200 hover:text-blue-700 transition-colors"
                            >
                              Live Demo
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          ) : proj.repoUrl ? (
                            <a
                              href={proj.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-800 bg-[#F8FAFC] border border-slate-200 hover:border-blue-200 hover:text-blue-700 transition-colors"
                            >
                              <GitHubMiniIcon />
                              Source
                            </a>
                          ) : null}

                          <button
                            type="button"
                            onClick={() => setSelectedProject(proj)}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors cursor-pointer"
                          >
                            Details
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 py-14 px-6 text-center">
              <p className="text-base font-bold text-slate-900">
                No projects match your current filters
              </p>
              <p className="text-sm text-slate-600 mt-1">
                Try clearing the search query or switching status/category.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 5. Engineering Stats Bar */}
      <section className="py-12 sm:py-14 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {engineeringStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-white border border-slate-200/90 p-5 flex items-center gap-4 hover:border-blue-200 hover:shadow-xs transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p
                      className="text-2xl font-bold text-slate-950 leading-none tabular-nums"
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                      }}
                    >
                      {stat.value}
                    </p>
                    <p className="text-xs font-medium text-slate-500 mt-1 truncate">
                      {stat.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Bottom Dark-Slate CTA Banner */}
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
                Start Building
              </span>
              <h2
                className="text-2xl sm:text-4xl font-bold text-white tracking-[-0.02em] leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Got a project idea ready for development?
              </h2>
              <p className="mt-3 text-sm sm:text-[15.5px] text-slate-300 leading-relaxed">
                Share your technical requirements and get a clear architecture
                plan and timeline within 24 hours.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                  to="/request-quote"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-[0_10px_24px_-8px_rgba(37,99,235,0.75)] transition-all"
                >
                  Start Your Project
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

      {/* 4. Project Quick-View Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          />

          <div className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-slate-200/80">
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 text-slate-700 hover:text-slate-950 hover:bg-white flex items-center justify-center shadow-sm cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative overflow-hidden bg-slate-100">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full aspect-[16/8] object-cover object-center block"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-blue-600 text-white shadow-sm">
                  {selectedProject.category}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-bold bg-white/95 ${
                    (statusStyles[selectedProject.status] || statusStyles.Completed).pill
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      (statusStyles[selectedProject.status] || statusStyles.Completed).dot
                    }`}
                  />
                  {selectedProject.status}
                </span>
                <span className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/95 text-slate-800">
                  {selectedProject.year} • {selectedProject.timeline}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h2
                  id="project-modal-title"
                  className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {selectedProject.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              {/* Key Features Built */}
              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/85 p-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-blue-700 mb-3">
                  Key Features Built
                </p>
                <ul className="space-y-2">
                  {selectedProject.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-[13.5px] text-slate-700 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Tech Stack */}
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                    Tech Stack Used
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg bg-blue-50/70 border border-blue-100 text-xs font-semibold text-blue-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Role / Deliverables */}
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                    Role &amp; Deliverables
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.deliverables.map((del) => (
                      <span
                        key={del}
                        className="px-3 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200/90 text-xs font-semibold text-slate-700"
                      >
                        {del}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 bg-[#F8FAFC] border border-slate-200 hover:border-blue-200 hover:text-blue-700 transition-colors"
                    >
                      Live Demo
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  {selectedProject.repoUrl && (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 bg-[#F8FAFC] border border-slate-200 hover:border-blue-200 hover:text-blue-700 transition-colors"
                    >
                      <GitHubMiniIcon />
                      GitHub
                    </a>
                  )}
                </div>

                <Link
                  to="/request-quote"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-[0_8px_20px_-8px_rgba(37,99,235,0.6)] transition-all"
                >
                  Build Something Similar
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

export default OurProjects;
