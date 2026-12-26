import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import {
  ArrowRight,
  ArrowDown,
  ChevronRight,
  X,
  Briefcase,
  MapPin,
  Clock,
  Laptop,
  GraduationCap,
  Cpu,
  TrendingUp,
  Users,
  Rocket,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Send,
  Link2,
  FileText,
  User,
  Mail,
  Phone,
  Sparkles,
  RotateCcw,
} from "lucide-react";

import heroBg from "../../assets/about-hero-bg.jpg";

/* -------------------------------------------------------------------------- */
/*                                 STATIC DATA                                */
/* -------------------------------------------------------------------------- */

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const perks = [
  {
    num: "01",
    tag: "Flexibility",
    icon: Laptop,
    title: "Flexible / Remote Work",
    desc: "Hybrid and remote-friendly schedules designed for focused deep work and balance.",
  },
  {
    num: "02",
    tag: "Mentorship",
    icon: GraduationCap,
    title: "Learning & Growth",
    desc: "Mentorship, course support, and hands-on exposure to real production builds.",
  },
  {
    num: "03",
    tag: "Latest Tools",
    icon: Cpu,
    title: "Modern Tech Stack",
    desc: "Work daily with React, Next.js, Node.js, MongoDB, Flutter, AWS, and applied AI.",
  },
  {
    num: "04",
    tag: "Rewards",
    icon: TrendingUp,
    title: "Competitive Compensation",
    desc: "Fair pay paired with transparent performance-based growth and milestone rewards.",
  },
  {
    num: "05",
    tag: "Culture",
    icon: Users,
    title: "Collaborative Culture",
    desc: "Open engineering reviews, honest feedback, and zero micromanagement.",
  },
  {
    num: "06",
    tag: "Real Products",
    icon: Rocket,
    title: "Impactful Work",
    desc: "Ship real digital products used by startups, clinics, stores, and global teams.",
  },
];

const departmentTabs = [
  "All",
  "Engineering",
  "Mobile Apps",
  "UI/UX Design",
  "AI & Cloud",
  "Marketing & Ops",
];

const workTypes = ["All Types", "Full-Time", "Internship", "Remote"];

const fallbackJobs = [
  {
    _id: "mern-dev",
    title: "Full Stack MERN Developer",
    department: "Engineering",
    location: "Remote / Noida",
    type: "Full-Time",
    experience: "1–3 Years",
    compensation: "₹6L – ₹11L / yr",
    summary:
      "Build scalable React interfaces, REST APIs, and MongoDB data models powering client SaaS portals and custom web products.",
    skills: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    responsibilities: [
      "Develop clean, responsive React components and reusable UI patterns",
      "Design validated Node/Express APIs with JWT authentication & RBAC",
      "Collaborate directly with designers during weekly sprint reviews",
      "Optimize database queries, page speed, and production deployments",
    ],
  },
  {
    _id: "uiux-intern",
    title: "UI/UX Designer Intern",
    department: "UI/UX Design",
    location: "Remote",
    type: "Internship",
    experience: "0–1 Year",
    compensation: "₹12K – ₹18K / mo",
    summary:
      "Assist our design lead in creating clean wireframes, Figma design systems, and interactive web/mobile prototypes for client projects.",
    skills: ["Figma", "Wireframing", "Prototyping", "Design Systems"],
    responsibilities: [
      "Create low- and high-fidelity screens for responsive web & mobile flows",
      "Maintain consistent typography, spacing, and reusable component kits",
      "Participate in usability walkthroughs and iterate on team feedback",
      "Prepare tidy developer handoff specs alongside frontend engineers",
    ],
  },
  {
    _id: "android-dev",
    title: "Android / Flutter Developer",
    department: "Mobile Apps",
    location: "Bengaluru / Remote",
    type: "Full-Time",
    experience: "1–2 Years",
    compensation: "₹5.5L – ₹9.5L / yr",
    summary:
      "Craft fast, battery-friendly Android and cross-platform apps featuring offline caching, push alerts, and clean API sync.",
    skills: ["Flutter", "Kotlin", "Firebase", "REST APIs"],
    responsibilities: [
      "Build smooth mobile screens tuned for varied screen sizes and DPIs",
      "Integrate push notifications, payment SDKs, and offline storage",
      "Debug performance bottlenecks and maintain green Play Store vitals",
      "Support app signing, testing releases, and Play Console rollouts",
    ],
  },
  {
    _id: "ai-cloud-eng",
    title: "AI & Cloud Engineer",
    department: "AI & Cloud",
    location: "Remote",
    type: "Remote",
    experience: "1–3 Years",
    compensation: "₹8L – ₹14L / yr",
    summary:
      "Build practical RAG pipelines with Python/FastAPI and automate containerized AWS deployments with CI/CD pipelines.",
    skills: ["Python", "FastAPI", "OpenAI API", "AWS", "Docker"],
    responsibilities: [
      "Develop grounded RAG document search and automation microservices",
      "Containerize Node/Python services and maintain GitHub Actions CI/CD",
      "Monitor uptime, latency, backups, and monthly cloud spend",
      "Evaluate AI response quality and enforce strict access controls",
    ],
  },
  {
    _id: "frontend-intern",
    title: "React Frontend Developer Intern",
    department: "Engineering",
    location: "Noida / Remote",
    type: "Internship",
    experience: "0–1 Year",
    compensation: "₹10K – ₹15K / mo",
    summary:
      "Turn Figma prototypes into crisp, accessible React + Tailwind CSS pages while learning real production Git workflows.",
    skills: ["React.js", "JavaScript", "Tailwind CSS", "Git"],
    responsibilities: [
      "Implement responsive landing pages and interactive UI components",
      "Connect frontend views cleanly with REST API endpoints",
      "Write lint-free, readable code reviewed by senior engineers",
      "Test layouts across mobile, tablet, and desktop breakpoints",
    ],
  },
  {
    _id: "ops-growth",
    title: "Project Coordinator & Operations",
    department: "Marketing & Ops",
    location: "Bengaluru / Hybrid",
    type: "Full-Time",
    experience: "1–2 Years",
    compensation: "₹4.5L – ₹7.5L / yr",
    summary:
      "Keep client sprints running smoothly, organize weekly demos, manage inquiry follow-ups, and support content outreach.",
    skills: ["Agile", "Client Communication", "Documentation", "Notion"],
    responsibilities: [
      "Track sprint milestones, feedback lists, and delivery checklists",
      "Coordinate discovery calls and weekly client demo schedules",
      "Maintain crisp internal SOPs and project handover notes",
      "Support case study publishing and LinkedIn outreach updates",
    ],
  },
];

const hiringSteps = [
  {
    num: "01",
    duration: "1–2 Days",
    title: "Application Review",
    desc: "Our team reviews your resume, GitHub, or portfolio carefully.",
    outcome: "Portfolio & CV check",
  },
  {
    num: "02",
    duration: "15 Min",
    title: "Intro Call",
    desc: "A short, friendly chat about your experience, goals, and the role.",
    outcome: "Role & culture fit",
  },
  {
    num: "03",
    duration: "Practical",
    title: "Technical / Task Round",
    desc: "A focused real-world coding or design task — no trick puzzles.",
    outcome: "Hands-on walkthrough",
  },
  {
    num: "04",
    duration: "Welcome!",
    title: "Final Offer & Onboarding",
    desc: "Clear offer details followed by a calm, structured first week.",
    outcome: "Structured Day 1",
  },
];

const perkSpans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-6",
  "lg:col-span-6",
];

const initialAppForm = {
  fullName: "",
  email: "",
  phone: "",
  portfolioUrl: "",
  resumeUrl: "",
  coverNote: "",
};

/* -------------------------------------------------------------------------- */
/*                              CAREERS COMPONENT                             */
/* -------------------------------------------------------------------------- */

const Careers = () => {
  const [jobs, setJobs] = useState(fallbackJobs);
  const [activeDept, setActiveDept] = useState("All");
  const [workType, setWorkType] = useState("All Types");
  const [drawerState, setDrawerState] = useState(null); // { mode: 'job' | 'general', job: object | null }
  const [appForm, setAppForm] = useState(initialAppForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // { type, text }

  // Pull live open roles from MongoDB Careers collection when backend is up
  useEffect(() => {
    let ignore = false;
    axios
      .get(`${API_BASE_URL}/careers`)
      .then((res) => {
        const list = Array.isArray(res.data)
          ? res.data
          : Array.isArray(res.data?.jobs)
            ? res.data.jobs
            : Array.isArray(res.data?.careers)
              ? res.data.careers
              : [];
        if (!ignore && list.length > 0) {
          const normalized = list.map((j, idx) => ({
            _id: j._id || `job-${idx}`,
            title: j.title || "Open Role",
            department: j.department || "Engineering",
            location: j.location || "Remote",
            type: j.type || "Full-Time",
            experience: j.experience || "0–2 Years",
            compensation: j.compensation || j.salaryRange || j.salary || "",
            summary: j.summary || j.description || "",
            skills: Array.isArray(j.skills)
              ? j.skills
              : typeof j.skills === "string"
                ? j.skills.split(",").map((s) => s.trim()).filter(Boolean)
                : ["React", "Node.js"],
            responsibilities: Array.isArray(j.responsibilities) && j.responsibilities.length
              ? j.responsibilities
              : [
                  "Collaborate closely with engineers and designers",
                  "Deliver clean, well-tested production features",
                  "Participate in weekly sprint reviews",
                ],
          }));
          setJobs(normalized);
        }
      })
      .catch(() => {
        // Keep curated fallback roles when backend isn't running
      });
    return () => {
      ignore = true;
    };
  }, []);

  // Lock body scroll & close drawer on Escape
  useEffect(() => {
    if (!drawerState) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setDrawerState(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [drawerState]);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const deptMatch = activeDept === "All" || job.department === activeDept;
      const typeMatch =
        workType === "All Types" ||
        job.type === workType ||
        (workType === "Remote" &&
          (job.location || "").toLowerCase().includes("remote"));
      return deptMatch && typeMatch;
    });
  }, [jobs, activeDept, workType]);

  const openJobDrawer = (job) => {
    setAppForm(initialAppForm);
    setErrors({});
    setSubmitStatus(null);
    setDrawerState({ mode: "job", job });
  };

  const openGeneralDrawer = () => {
    setAppForm(initialAppForm);
    setErrors({});
    setSubmitStatus(null);
    setDrawerState({ mode: "general", job: null });
  };

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setAppForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    if (submitStatus) setSubmitStatus(null);
  };

  const validateApp = () => {
    const next = {};
    if (!appForm.fullName.trim()) {
      next.fullName = "Please enter your full name.";
    }
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!appForm.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!emailRe.test(appForm.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    const digits = appForm.phone.replace(/[\s\-()+]/g, "");
    if (!digits) {
      next.phone = "Please enter your phone number.";
    } else if (!/^\d{7,15}$/.test(digits)) {
      next.phone = "Please enter a valid phone number.";
    }
    if (!appForm.resumeUrl.trim()) {
      next.resumeUrl = "Please provide a resume link (Google Drive / PDF URL).";
    }
    return next;
  };

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateApp();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setSubmitStatus(null);

    try {
      const payload = {
        roleTitle: drawerState?.job?.title || "General Application",
        jobId: drawerState?.job?._id || null,
        fullName: appForm.fullName.trim(),
        email: appForm.email.trim(),
        phone: appForm.phone.trim(),
        portfolioUrl: appForm.portfolioUrl.trim(),
        resumeUrl: appForm.resumeUrl.trim(),
        coverNote: appForm.coverNote.trim(),
      };

      const res = await axios.post(`${API_BASE_URL}/careers/apply`, payload);
      if (res.status === 200 || res.status === 201) {
        const msg =
          res.data?.message ||
          "Application submitted! Our team will review it and reach out soon.";
        setSubmitStatus({ type: "success", text: msg });
        toast.success("Application received!");
        setAppForm(initialAppForm);
        setErrors({});
      }
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        "Could not reach our server right now. Please email your resume to careers@sernitetech.com.";
      setSubmitStatus({ type: "error", text: msg });
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (hasErr, withIcon = true) =>
    `w-full rounded-xl bg-[#F8FAFC] border py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:bg-white focus:outline-none focus:ring-4 ${
      withIcon ? "pl-10 pr-3.5" : "px-3.5"
    } ${
      hasErr
        ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/10"
        : "border-slate-200/90 hover:border-slate-300 focus:border-blue-500 focus:ring-blue-500/10"
    }`;

  return (
    <div className="w-full bg-white text-slate-900">
      {/* 1. Centered 380px Page Hero Banner */}
      <section className="relative overflow-hidden border-b border-slate-200/80 min-h-[320px] sm:min-h-[350px] lg:h-[380px] flex items-center justify-center">
        <img
          src={heroBg}
          alt="Sernite bright modern office atrium"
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
              <span className="text-slate-900 font-semibold">Careers</span>
            </nav>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50/95 backdrop-blur-sm border border-blue-200/80 text-blue-700 text-[10px] font-semibold uppercase tracking-[0.08em]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              We&apos;re Hiring
            </span>
          </div>

          <h1
            className="text-2xl sm:text-4xl lg:text-[44px] font-bold text-slate-950 tracking-[-0.02em] leading-[1.15]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Build the Future of Technology{" "}
            <span className="relative inline-block text-blue-700">
              With Sernite.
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
            Join a collaborative, fast-growing team of developers, designers,
            and problem solvers shipping real products for startups and global
            brands.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#open-positions"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-[0_10px_24px_-10px_rgba(37,99,235,0.65)] transition-all"
            >
              View Open Positions
              <ArrowDown className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={openGeneralDrawer}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-800 bg-white/90 backdrop-blur-sm border border-slate-200 hover:border-blue-300 hover:text-blue-700 shadow-xs transition-colors cursor-pointer"
            >
              General Application
            </button>
          </div>
        </div>
      </section>

      {/* 2. Perks & Benefits — Staggered 12-Col Designer Bento Grid */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-2.5">
                Perks &amp; Benefits
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Why Build Your Career Here
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              A calm, growth-focused workplace where strong craft matters more
              than busywork.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
            {perks.map((perk, idx) => {
              const Icon = perk.icon;
              const isWide = idx === 0 || idx === 3;
              return (
                <article
                  key={perk.num}
                  className={`${perkSpans[idx] || "lg:col-span-4"} group relative overflow-hidden rounded-2xl border p-5 sm:p-6 hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between ${
                    isWide
                      ? "bg-gradient-to-br from-white via-white to-blue-50/55 border-blue-200/85 hover:border-blue-300 hover:shadow-[0_18px_38px_-20px_rgba(37,99,235,0.28)]"
                      : "bg-white border-slate-200/90 hover:border-blue-200 hover:shadow-[0_16px_34px_-20px_rgba(37,99,235,0.22)]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                  />
                  {isWide && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-35 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)]"
                    />
                  )}

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center transition-all duration-200 group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white group-hover:shadow-[0_10px_20px_-8px_rgba(37,99,235,0.55)]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#F8FAFC] border border-slate-200/80 text-slate-600 group-hover:bg-blue-50 group-hover:border-blue-200 group-hover:text-blue-700 transition-colors">
                          {perk.tag}
                        </span>
                        <span
                          className="text-lg font-bold text-slate-200 group-hover:text-blue-200 transition-colors tabular-nums"
                          style={{
                            fontFamily: "'Playfair Display', Georgia, serif",
                          }}
                        >
                          {perk.num}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-[16.5px] sm:text-[17.5px] font-bold text-slate-950 group-hover:text-blue-700 transition-colors leading-snug">
                      {perk.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] text-slate-600 leading-relaxed max-w-xl">
                      {perk.desc}
                    </p>
                  </div>

                  <div className="relative z-10 mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11.5px] font-semibold">
                    <span className="inline-flex items-center gap-1.5 text-slate-600 group-hover:text-blue-700 transition-colors">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                      For every team member
                    </span>
                    <span className="text-slate-400">Sernite</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Filter Bar + 4. Executive Job Board Listings */}
      <section id="open-positions" className="py-14 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-2.5">
                Open Positions
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {filteredJobs.length} Open{" "}
                {filteredJobs.length === 1 ? "Role" : "Roles"}
              </h2>
            </div>

            {(activeDept !== "All" || workType !== "All Types") && (
              <button
                type="button"
                onClick={() => {
                  setActiveDept("All");
                  setWorkType("All Types");
                }}
                className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 bg-[#F8FAFC] border border-slate-200 hover:text-blue-700 hover:border-blue-200 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Filters
              </button>
            )}
          </div>

          {/* Filter Toolbar with Live Role Counts */}
          <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/85 p-3 sm:p-3.5 mb-7 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
              {departmentTabs.map((dept) => {
                const active = activeDept === dept;
                const count =
                  dept === "All"
                    ? jobs.length
                    : jobs.filter((j) => j.department === dept).length;
                return (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setActiveDept(dept)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-all cursor-pointer ${
                      active
                        ? "bg-blue-600 text-white border-blue-600 shadow-[0_6px_14px_-6px_rgba(37,99,235,0.65)]"
                        : "bg-white text-slate-700 border-slate-200/90 hover:border-blue-300 hover:text-blue-700"
                    }`}
                  >
                    <span>{dept}</span>
                    <span
                      className={`text-[10.5px] font-bold px-1.5 py-0.2 rounded-full ${
                        active
                          ? "bg-white/20 text-white"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <select
              value={workType}
              onChange={(e) => setWorkType(e.target.value)}
              aria-label="Filter by work type"
              className="rounded-xl bg-white border border-slate-200/90 px-3.5 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:border-blue-500 cursor-pointer shrink-0"
            >
              {workTypes.map((wt) => (
                <option key={wt} value={wt}>
                  {wt}
                </option>
              ))}
            </select>
          </div>

          {/* Executive Job Board Cards */}
          {filteredJobs.length > 0 ? (
            <div className="space-y-4">
              {filteredJobs.map((job, idx) => (
                <article
                  key={job._id}
                  className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-22px_rgba(37,99,235,0.26)] transition-all duration-200 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-[4px] bg-gradient-to-b from-blue-600 to-sky-400 scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-200"
                  />

                  {/* Left: Number Tile + Info */}
                  <div className="flex items-start gap-4 min-w-0 flex-1">
                    <div
                      className="hidden sm:flex w-12 h-12 rounded-2xl bg-[#F8FAFC] border border-slate-200/90 text-slate-400 group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white text-base font-bold items-center justify-center shrink-0 transition-all shadow-2xs"
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                      }}
                    >
                      0{idx + 1}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-100 text-[10.5px] font-bold text-blue-700">
                          {job.department}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-100 text-[10.5px] font-semibold text-emerald-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          {job.type}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-slate-500">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          {job.location}
                        </span>
                        <span className="text-slate-300" aria-hidden="true">
                          •
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-slate-500">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          {job.experience}
                        </span>
                      </div>

                      <h3
                        onClick={() => openJobDrawer(job)}
                        className="text-lg sm:text-[21px] font-bold text-slate-950 group-hover:text-blue-700 transition-colors cursor-pointer leading-snug"
                        style={{
                          fontFamily: "'Playfair Display', Georgia, serif",
                        }}
                      >
                        {job.title}
                      </h3>

                      <p className="mt-1 text-[13.5px] text-slate-600 leading-relaxed max-w-2xl">
                        {job.summary}
                      </p>

                      {/* Top Required Skills */}
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {job.skills.slice(0, 4).map((sk) => (
                          <span
                            key={sk}
                            className="px-2 py-0.5 rounded-md bg-[#F8FAFC] border border-slate-200/80 text-[11px] font-semibold text-slate-600"
                          >
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right: Compensation + Buttons */}
                  <div className="flex flex-col sm:flex-row lg:flex-col sm:items-center lg:items-end justify-between gap-3 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-100 shrink-0">
                    {job.compensation && (
                      <div className="lg:text-right">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Compensation
                        </p>
                        <p className="text-sm font-bold text-slate-950">
                          {job.compensation}
                        </p>
                      </div>
                    )}

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openJobDrawer(job)}
                        className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 bg-[#F8FAFC] border border-slate-200 hover:border-blue-200 hover:text-blue-700 transition-colors cursor-pointer"
                      >
                        Details
                      </button>
                      <button
                        type="button"
                        onClick={() => openJobDrawer(job)}
                        className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-[0_8px_20px_-8px_rgba(37,99,235,0.65)] transition-all cursor-pointer"
                      >
                        Apply Now
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 py-14 px-6 text-center">
              <p className="text-base font-bold text-slate-900">
                No matching roles right now
              </p>
              <p className="text-sm text-slate-600 mt-1">
                Try clearing filters or send us a spontaneous application.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setActiveDept("All");
                    setWorkType("All Types");
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:border-blue-200 cursor-pointer"
                >
                  Reset Filters
                </button>
                <button
                  type="button"
                  onClick={openGeneralDrawer}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 cursor-pointer"
                >
                  Send General Application
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 6. Our Hiring Process — Connected Editorial Timeline */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-2.5">
              Hiring Process
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Simple, Respectful &amp; Transparent
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              From your first application to onboarding — usually completed in
              under two weeks.
            </p>
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-[22px] left-[12.5%] right-[12.5%] h-[2px] bg-gradient-to-r from-blue-200 via-blue-500 to-blue-200"
            />
            {hiringSteps.map((step) => (
              <div
                key={step.num}
                className="group relative flex flex-col items-start lg:items-center"
              >
                <div className="relative z-10 w-11 h-11 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 text-white text-xs font-bold flex items-center justify-center shadow-[0_8px_18px_-6px_rgba(37,99,235,0.65)] ring-4 ring-[#F8FAFC] mb-4 group-hover:scale-110 transition-transform">
                  {step.num}
                </div>

                <div className="relative overflow-hidden w-full flex-1 rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 lg:text-center hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_36px_-22px_rgba(37,99,235,0.24)] transition-all flex flex-col justify-between">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-600 to-sky-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-2 right-2.5 text-5xl font-bold text-slate-100 select-none leading-none"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {step.num}
                  </span>

                  <div className="relative z-10">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[10.5px] font-bold uppercase tracking-wider mb-3">
                      {step.duration}
                    </span>
                    <h3 className="text-[16px] font-bold text-slate-950 group-hover:text-blue-700 transition-colors leading-snug">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-slate-600 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>

                  <div className="relative z-10 mt-5 pt-3 border-t border-slate-100 inline-flex lg:justify-center items-center gap-1.5 text-[11.5px] font-semibold text-blue-700">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{step.outcome}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Spontaneous Application Banner */}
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
                <Sparkles className="w-3.5 h-3.5" />
                Open Talent Pool
              </span>
              <h2
                className="text-2xl sm:text-4xl font-bold text-white tracking-[-0.02em] leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Don&apos;t see a role that fits you?
              </h2>
              <p className="mt-3 text-sm sm:text-[15.5px] text-slate-300 leading-relaxed">
                Send us your resume anyway — we&apos;re always happy to meet
                great talent.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={openGeneralDrawer}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-[0_10px_24px_-8px_rgba(37,99,235,0.75)] transition-all cursor-pointer"
                >
                  Send General Application
                  <ArrowRight className="w-4 h-4" />
                </button>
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

      {/* 5. Job Detail & Application Slide-Over Drawer */}
      {drawerState && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="career-drawer-title"
        >
          <div
            className="absolute inset-0 bg-slate-950/55 backdrop-blur-sm"
            onClick={() => setDrawerState(null)}
          />

          <div className="relative z-10 w-full max-w-2xl h-full bg-white shadow-2xl border-l border-slate-200 flex flex-col">
            {/* Drawer Header */}
            <div className="px-6 py-4 border-b border-slate-200/80 flex items-center justify-between gap-3 shrink-0 bg-white/95 backdrop-blur-md">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-100 text-[10.5px] font-bold uppercase tracking-wider text-blue-700">
                  {drawerState.job ? drawerState.job.department : "Open Talent"}
                </span>
                <h2
                  id="career-drawer-title"
                  className="text-lg sm:text-xl font-bold text-slate-950 mt-1 truncate"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {drawerState.job
                    ? drawerState.job.title
                    : "General Application"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerState(null)}
                aria-label="Close application drawer"
                className="w-9 h-9 rounded-full bg-[#F8FAFC] border border-slate-200 text-slate-600 hover:text-slate-950 hover:bg-slate-100 flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 sm:px-7 py-6 space-y-6">
              {/* Role Summary (when applying to a specific job) */}
              {drawerState.job ? (
                <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/85 p-5 space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200/80">
                      <MapPin className="w-3.5 h-3.5 text-blue-600" />
                      {drawerState.job.location}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200/80">
                      <Briefcase className="w-3.5 h-3.5 text-blue-600" />
                      {drawerState.job.type}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200/80">
                      <Clock className="w-3.5 h-3.5 text-blue-600" />
                      {drawerState.job.experience}
                    </span>
                    {drawerState.job.compensation && (
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200/80 text-emerald-700 font-bold">
                        {drawerState.job.compensation}
                      </span>
                    )}
                  </div>

                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Key Responsibilities
                    </p>
                    <ul className="space-y-1.5">
                      {drawerState.job.responsibilities.map((r) => (
                        <li
                          key={r}
                          className="flex items-start gap-2 text-[13px] text-slate-700 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Required Skills
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {drawerState.job.skills.map((sk) => (
                        <span
                          key={sk}
                          className="px-2.5 py-1 rounded-lg bg-white border border-blue-100 text-[11.5px] font-semibold text-blue-700"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl bg-blue-50/60 border border-blue-100 p-4 text-[13.5px] text-slate-700 leading-relaxed">
                  Share your background and portfolio link below — we&apos;ll
                  reach out as soon as a matching opportunity opens up.
                </div>
              )}

              {/* Application Form */}
              <div>
                <h3 className="text-base font-bold text-slate-950 mb-1">
                  Submit Your Application
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  Fields marked <span className="text-rose-500">*</span> are
                  required.
                </p>

                {submitStatus && (
                  <div
                    role="alert"
                    className={`mb-4 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                      submitStatus.type === "success"
                        ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                        : "bg-rose-50 border-rose-200 text-rose-800"
                    }`}
                  >
                    {submitStatus.type === "success" ? (
                      <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-600" />
                    ) : (
                      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-rose-600" />
                    )}
                    <span>{submitStatus.text}</span>
                  </div>
                )}

                <form
                  onSubmit={handleApplySubmit}
                  noValidate
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="app-name"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Full Name <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="app-name"
                          name="fullName"
                          type="text"
                          value={appForm.fullName}
                          onChange={handleFieldChange}
                          placeholder="Your full name"
                          className={inputClass(errors.fullName)}
                        />
                      </div>
                      {errors.fullName && (
                        <p className="mt-1 text-xs font-medium text-rose-600">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="app-email"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Email Address <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="app-email"
                          name="email"
                          type="email"
                          value={appForm.email}
                          onChange={handleFieldChange}
                          placeholder="you@email.com"
                          className={inputClass(errors.email)}
                        />
                      </div>
                      {errors.email && (
                        <p className="mt-1 text-xs font-medium text-rose-600">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="app-phone"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Phone Number <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="app-phone"
                          name="phone"
                          type="tel"
                          value={appForm.phone}
                          onChange={handleFieldChange}
                          placeholder="+91 98765 43210"
                          className={inputClass(errors.phone)}
                        />
                      </div>
                      {errors.phone && (
                        <p className="mt-1 text-xs font-medium text-rose-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="app-portfolio"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Portfolio / GitHub / LinkedIn
                      </label>
                      <div className="relative">
                        <Link2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="app-portfolio"
                          name="portfolioUrl"
                          type="url"
                          value={appForm.portfolioUrl}
                          onChange={handleFieldChange}
                          placeholder="https://github.com/username"
                          className={inputClass(false)}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="app-resume"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Resume Link (Drive / PDF URL){" "}
                      <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <FileText className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="app-resume"
                        name="resumeUrl"
                        type="url"
                        value={appForm.resumeUrl}
                        onChange={handleFieldChange}
                        placeholder="https://drive.google.com/..."
                        className={inputClass(errors.resumeUrl)}
                      />
                    </div>
                    {errors.resumeUrl && (
                      <p className="mt-1 text-xs font-medium text-rose-600">
                        {errors.resumeUrl}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="app-note"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Why do you want to join Sernite?{" "}
                      <span className="text-slate-400 font-normal">
                        (optional)
                      </span>
                    </label>
                    <textarea
                      id="app-note"
                      name="coverNote"
                      rows={4}
                      value={appForm.coverNote}
                      onChange={handleFieldChange}
                      placeholder="Share a quick intro, favorite projects you've built, or availability..."
                      className={`${inputClass(false, false)} resize-y min-h-[100px]`}
                    />
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 shadow-[0_10px_24px_-10px_rgba(37,99,235,0.65)] transition-all cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Submit Application
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Careers;
