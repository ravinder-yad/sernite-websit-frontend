import { useState, useEffect, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import {
  ArrowRight,
  ChevronRight,
  Star,
  Quote,
  CheckCircle2,
  AlertCircle,
  MessageSquarePlus,
  X,
  Loader2,
  Send,
  ShieldCheck,
  Award,
  TrendingUp,
  Headphones,
  RotateCcw,
} from "lucide-react";

import heroBg from "../../assets/contact-hero-bg.jpg";
import kartnestImg from "../../assets/project-kartnest.jpg";
import ImageUploadField from "../../components/common/ImageUploadField";

/* -------------------------------------------------------------------------- */
/*                                 STATIC DATA                                */
/* -------------------------------------------------------------------------- */

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const filterCategories = [
  "All Reviews",
  "Web Development",
  "Mobile Apps",
  "AI & ML",
  "Cloud & DevOps",
  "UI/UX Design",
];

const featuredStory = {
  quote:
    "Festive sales used to keep our team up all night worrying about slow pages and crashes. After Sernite rebuilt our storefront and checkout, mobile conversions surged by 65% and the site stayed effortless even at 4x traffic.",
  name: "Meera Nair",
  role: "Co-Founder",
  company: "KartNest Retail",
  initials: "MN",
  metric: "+65% Conversion Rate",
  service: "Web & E-commerce",
  image: kartnestImg,
};

const fallbackReviews = [
  {
    _id: "rev-1",
    category: "Web Development",
    rating: 5,
    quote:
      "Sernite turned our messy daily reconciliation spreadsheets into one crisp portal our finance analysts genuinely enjoy using every morning.",
    projectTag: "FinTech Web App",
    name: "Ankit Verma",
    role: "Head of Operations",
    company: "FinPulse Technologies",
    initials: "AV",
  },
  {
    _id: "rev-2",
    category: "Mobile Apps",
    rating: 5,
    quote:
      "Our clinic staff picked up the new tablet scheduling flow in a single afternoon. Automated reminders cut missed patient appointments noticeably.",
    projectTag: "Telehealth Mobile App",
    name: "Dr. Rohan Mehta",
    role: "Director of Care",
    company: "MediSync Health",
    initials: "RM",
  },
  {
    _id: "rev-3",
    category: "AI & ML",
    rating: 5,
    quote:
      "Every answer from our internal AI assistant links straight back to the exact policy paragraph. That grounded transparency is why our engineers actually trust it.",
    projectTag: "RAG Knowledge Assistant",
    name: "Siddharth Rao",
    role: "VP Engineering",
    company: "NexaDesk Software",
    initials: "SR",
  },
  {
    _id: "rev-4",
    category: "Cloud & DevOps",
    rating: 5,
    quote:
      "Production releases went from a nervous Friday ritual to a calm six-minute automated pipeline — and our monthly AWS bill dropped by over a third.",
    projectTag: "AWS & CI/CD Migration",
    name: "Karan Malhotra",
    role: "CTO",
    company: "CoreGrid Logistics",
    initials: "KM",
  },
  {
    _id: "rev-5",
    category: "UI/UX Design",
    rating: 5,
    quote:
      "They simplified 40+ cluttered dashboard screens into a cohesive Figma system that cut our onboarding support tickets by nearly 40%.",
    projectTag: "SaaS Dashboard Redesign",
    name: "Aisha Khan",
    role: "Product Manager",
    company: "Velora Cloud",
    initials: "AK",
  },
  {
    _id: "rev-6",
    category: "Web Development",
    rating: 5,
    quote:
      "Putting live classes, recorded modules, quizzes, and certificates under one clean LMS immediately lifted student completion rates.",
    projectTag: "EdTech LMS Platform",
    name: "Pooja Kulkarni",
    role: "Product Lead",
    company: "BrightPath Academy",
    initials: "PK",
  },
  {
    _id: "rev-7",
    category: "Mobile Apps",
    rating: 5,
    quote:
      "Members love the instant QR check-in and renewal nudges. Sernite communicated clearly every sprint and handled both store rollouts smoothly.",
    projectTag: "Flutter Member App",
    name: "Rahul Bansal",
    role: "Founder",
    company: "PulseFit Studios",
    initials: "RB",
  },
  {
    _id: "rev-8",
    category: "AI & ML",
    rating: 5,
    quote:
      "Semantic product search finally understands everyday phrases and typos. Shoppers find what they want faster without dropping off.",
    projectTag: "AI Search Integration",
    name: "Neha Gupta",
    role: "Growth Lead",
    company: "SmartCart India",
    initials: "NG",
  },
  {
    _id: "rev-9",
    category: "UI/UX Design",
    rating: 5,
    quote:
      "Their developer handoff was spotless — consistent spacing tokens, responsive frames, and zero guesswork during implementation.",
    projectTag: "Mobile Checkout UX",
    name: "Vikash Sinha",
    role: "Engineering Lead",
    company: "PayBridge Labs",
    initials: "VS",
  },
];

const partnerBrands = [
  { name: "FinPulse", short: "FP", accent: "#2563EB", tag: "FinTech", sub: "Reconciliation Portal" },
  { name: "KartNest", short: "KN", accent: "#059669", tag: "E-commerce", sub: "Mobile Storefront" },
  { name: "MediSync", short: "MS", accent: "#0284C7", tag: "HealthTech", sub: "Telehealth Suite" },
  { name: "BrightPath", short: "BP", accent: "#4F46E5", tag: "EdTech", sub: "Cohort LMS Platform" },
  { name: "NexaDesk", short: "ND", accent: "#0F172A", tag: "AI SaaS", sub: "RAG Knowledge Hub" },
  { name: "CoreGrid", short: "CG", accent: "#D97706", tag: "Logistics", sub: "Cloud & Dispatch Ops" },
];

const successMetrics = [
  { target: 99, decimals: 0, suffix: "%", label: "Client Satisfaction", icon: ShieldCheck },
  { target: 50, decimals: 0, suffix: "+", label: "Delivered Projects", icon: Award },
  { target: 4.9, decimals: 1, suffix: "★", label: "Average Review Score", icon: TrendingUp },
  { staticValue: "24/7", label: "Post-Launch Support", icon: Headphones },
];

const AnimatedMetric = ({ target, decimals = 0, suffix = "", triggerKey }) => {
  const [val, setVal] = useState(target);

  useEffect(() => {
    if (triggerKey === 0) return undefined;
    let rafId;
    const duration = 1100;
    const start = performance.now();

    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const current = target * eased;
      setVal(decimals > 0 ? Number(current.toFixed(decimals)) : Math.round(current));
      if (p < 1) rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, decimals, triggerKey]);

  return (
    <>
      {decimals > 0 ? val.toFixed(decimals) : val}
      {suffix}
    </>
  );
};

const getInitials = (name = "Client") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");

const initialForm = {
  name: "",
  role: "",
  company: "",
  avatarUrl: "",
  category: "Web Development",
  projectTag: "",
  rating: 5,
  quote: "",
};

/* -------------------------------------------------------------------------- */
/*                           TESTIMONIALS COMPONENT                           */
/* -------------------------------------------------------------------------- */

const Testimonials = () => {
  const [reviews, setReviews] = useState(fallbackReviews);
  const [activeCategory, setActiveCategory] = useState("All Reviews");
  const [metricsTrigger, setMetricsTrigger] = useState(0);
  const metricsRef = useRef(null);

  // Submit review modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  // Pull live testimonials from MongoDB when backend is running
  useEffect(() => {
    let ignore = false;
    axios
      .get(`${API_BASE_URL}/testimonials`)
      .then((res) => {
        const list = Array.isArray(res.data)
          ? res.data
          : Array.isArray(res.data?.testimonials)
            ? res.data.testimonials
            : [];
        if (!ignore && list.length > 0) {
          const normalized = list.map((t, idx) => ({
            _id: t._id || `rev-${idx}`,
            category: t.category || "Web Development",
            rating: Number(t.rating) || 5,
            quote: t.quote || t.message || t.feedback || "",
            projectTag: t.projectTag || t.service || "Client Project",
            name: t.name || t.clientName || "Verified Client",
            role: t.role || t.designation || "Founder",
            company: t.company || "",
            avatarUrl: t.avatarUrl || "",
            initials: getInitials(t.name || t.clientName || "VC"),
          }));
          setReviews(normalized);
        }
      })
      .catch(() => {
        // Keep curated fallback reviews when backend isn't running
      });
    return () => {
      ignore = true;
    };
  }, []);

  // Scroll-trigger animated counters
  useEffect(() => {
    const node = metricsRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setMetricsTrigger((n) => n + 1);
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Modal Escape & scroll lock
  useEffect(() => {
    if (!modalOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [modalOpen]);

  const filteredReviews = useMemo(() => {
    if (activeCategory === "All Reviews") return reviews;
    return reviews.filter(
      (r) => r.category.toLowerCase() === activeCategory.toLowerCase()
    );
  }, [reviews, activeCategory]);

  const handleField = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    if (submitStatus) setSubmitStatus(null);
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.company.trim()) next.company = "Please enter your company name.";
    if (form.quote.trim().length < 15) {
      next.quote = "Please share at least a sentence of feedback.";
    }
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setSubmitting(true);
    setSubmitStatus(null);

    try {
      const res = await axios.post(`${API_BASE_URL}/testimonials`, {
        name: form.name.trim(),
        role: form.role.trim() || "Client",
        company: form.company.trim(),
        avatarUrl: form.avatarUrl.trim(),
        category: form.category,
        projectTag: form.projectTag.trim() || form.category,
        rating: form.rating,
        quote: form.quote.trim(),
      });
      if (res.status === 200 || res.status === 201) {
        setSubmitStatus({
          type: "success",
          text: "Thank you! Your review has been submitted for approval.",
        });
        toast.success("Review submitted — thank you!");
        setForm(initialForm);
        setErrors({});
      }
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        "Could not reach our server right now. Please try again in a moment.";
      setSubmitStatus({ type: "error", text: msg });
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (err) =>
    `w-full rounded-xl bg-[#F8FAFC] border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-4 transition-all ${
      err
        ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/10"
        : "border-slate-200/90 hover:border-slate-300 focus:border-blue-500 focus:ring-blue-500/10"
    }`;

  return (
    <div className="w-full bg-white text-slate-900">
      {/* 1. Centered 380px Page Hero Banner */}
      <section className="relative overflow-hidden border-b border-slate-200/80 min-h-[320px] sm:min-h-[350px] lg:h-[380px] flex items-center justify-center">
        <img
          src={heroBg}
          alt="Sernite client consultation lounge"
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
              <span className="text-slate-900 font-semibold">Testimonials</span>
            </nav>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50/95 backdrop-blur-sm border border-blue-200/80 text-blue-700 text-[10px] font-semibold uppercase tracking-[0.08em]">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              Client Stories
            </span>
          </div>

          <h1
            className="text-2xl sm:text-4xl lg:text-[42px] font-bold text-slate-950 tracking-[-0.02em] leading-[1.15]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Trusted by Startups, Founders &amp;{" "}
            <span className="relative inline-block text-blue-700">
              Growing Businesses.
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
            Hear directly from product teams who scaled their operations with
            Sernite&apos;s web, mobile, cloud, and AI engineering.
          </p>

          {/* Overall Rating Strip */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/92 backdrop-blur-md border border-slate-200/85 text-xs font-semibold text-slate-700 shadow-2xs">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <strong className="text-slate-950">4.9 / 5.0</strong> Star Rating
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/92 backdrop-blur-md border border-slate-200/85 text-xs font-semibold text-slate-700 shadow-2xs">
              <strong className="text-blue-700">50+</strong> Happy Clients
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/92 backdrop-blur-md border border-slate-200/85 text-xs font-semibold text-slate-700 shadow-2xs">
              <strong className="text-blue-700">95%</strong> Repeat Business
            </span>
          </div>
        </div>
      </section>

      {/* 2. Featured Client Spotlight */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#F8FAFC] via-white to-blue-50/45 border border-slate-200/90 shadow-[0_22px_50px_-28px_rgba(37,99,235,0.24)] grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <span
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute top-3.5 left-3.5 w-7 h-7 border-t-2 border-l-2 border-blue-600/30 rounded-tl-xl"
            />

            {/* Left Quote Side */}
            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-5">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-600 text-white text-[10.5px] font-bold uppercase tracking-wider">
                    Featured Story
                  </span>
                  <div className="inline-flex items-center gap-0.5 text-amber-400">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>

                <Quote className="w-8 h-8 text-blue-200 mb-3" />

                <blockquote
                  className="text-xl sm:text-2xl lg:text-[26px] font-medium italic text-slate-900 leading-[1.45] tracking-[-0.01em]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  &ldquo;{featuredStory.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 text-white text-sm font-bold flex items-center justify-center shadow-md">
                    {featuredStory.initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-950">
                      {featuredStory.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {featuredStory.role}, {featuredStory.company}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verified Client
                </span>
              </div>
            </div>

            {/* Right Visual + Outcome Card */}
            <div className="lg:col-span-5 p-4 sm:p-5 flex flex-col">
              <div className="relative h-full overflow-hidden rounded-2xl bg-slate-100 border border-slate-200/80 flex-1 min-h-[260px]">
                <img
                  src={featuredStory.image}
                  alt="KartNest e-commerce storefront mockup"
                  className="w-full h-full object-cover object-center block"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/95 backdrop-blur-md border border-white/80 p-4 shadow-lg flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10.5px] font-bold uppercase tracking-wider text-blue-700">
                      {featuredStory.service}
                    </p>
                    <p className="text-base font-bold text-slate-950 mt-0.5">
                      {featuredStory.metric}
                    </p>
                  </div>
                  <Link
                    to="/case-studies"
                    className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shrink-0 transition-colors"
                  >
                    Case Study
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Category Filter Bar */}
      <section className="sticky top-[72px] z-30 bg-white/95 backdrop-blur-md border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              {filterCategories.map((cat) => {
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
            <span className="text-xs font-semibold text-slate-500 shrink-0">
              Showing{" "}
              <strong className="text-slate-900">
                {filteredReviews.length}
              </strong>{" "}
              {filteredReviews.length === 1 ? "review" : "reviews"}
            </span>
          </div>
        </div>
      </section>

      {/* 4. Main Testimonials Grid (3-Col Responsive Cards) */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredReviews.length > 0 ? (
            <div className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5">
              {filteredReviews.map((rev) => (
                <blockquote
                  key={rev._id}
                  className="break-inside-avoid group relative overflow-hidden rounded-2xl bg-white border border-slate-200/90 p-6 hover:border-blue-200 hover:shadow-[0_18px_36px_-22px_rgba(37,99,235,0.22)] transition-all duration-200"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-600 to-sky-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                  />

                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className={`w-4 h-4 ${
                            n <= rev.rating
                              ? "fill-current"
                              : "text-slate-200"
                          }`}
                        />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-blue-100 group-hover:text-blue-200 transition-colors" />
                  </div>

                  <p className="text-[14.5px] text-slate-700 leading-relaxed">
                    &ldquo;{rev.quote}&rdquo;
                  </p>

                  <div className="mt-4">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-100 text-[10.5px] font-bold text-blue-700">
                      {rev.projectTag}
                    </span>
                  </div>

                  <footer className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3 min-w-0">
                      {rev.avatarUrl ? (
                        <img
                          src={rev.avatarUrl}
                          alt={rev.name}
                          className="w-9 h-9 rounded-xl object-cover border border-slate-200 shrink-0"
                        />
                      ) : (
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-slate-800 to-slate-950 group-hover:from-blue-600 group-hover:to-blue-700 text-white text-xs font-bold flex items-center justify-center shrink-0 transition-colors">
                          {rev.initials}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-950 truncate">
                          {rev.name}
                        </p>
                        <p className="text-[11.5px] text-slate-500 truncate">
                          {rev.role}
                          {rev.company ? `, ${rev.company}` : ""}
                        </p>
                      </div>
                    </div>
                    <span
                      title="Verified Client"
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-100 text-[10px] font-semibold text-emerald-700 shrink-0"
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      Verified
                    </span>
                  </footer>
                </blockquote>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 py-14 px-6 text-center">
              <p className="text-base font-bold text-slate-900">
                No reviews in &ldquo;{activeCategory}&rdquo; yet
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory("All Reviews")}
                className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                View All Reviews
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 5. Brands We've Worked With — Editorial 4/8 Partner Wall */}
      <section className="py-14 sm:py-16 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Intro */}
            <div className="lg:col-span-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-3">
                Our Partners
              </span>
              <h2
                className="text-2xl sm:text-[28px] font-bold text-slate-950 tracking-[-0.02em] leading-snug"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Brands &amp; Product Teams We&apos;ve Partnered With
              </h2>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                Long-term engineering partnerships across FinTech, HealthTech,
                E-commerce, EdTech, AI SaaS, and Logistics.
              </p>

              <Link
                to="/portfolio"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors group"
              >
                Explore delivered work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Right 3x2 Partner Emblem Grid */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {partnerBrands.map((brand) => (
                <div
                  key={brand.name}
                  className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200/90 p-5 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_32px_-20px_rgba(15,23,42,0.18)] transition-all duration-200 cursor-default"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                    style={{ backgroundColor: brand.accent }}
                  />

                  <div className="flex items-start justify-between gap-2 mb-3.5">
                    <span
                      className="w-10 h-10 rounded-xl border text-xs font-extrabold tracking-tight flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
                      style={{
                        backgroundColor: `${brand.accent}12`,
                        color: brand.accent,
                        borderColor: `${brand.accent}2E`,
                      }}
                    >
                      {brand.short}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#F8FAFC] border border-slate-200/80 text-[10px] font-bold uppercase tracking-wider text-slate-500 group-hover:text-slate-800 transition-colors">
                      {brand.tag}
                    </span>
                  </div>

                  <p
                    className="text-lg font-bold text-slate-900 group-hover:text-slate-950 transition-colors leading-snug"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {brand.name}
                  </p>
                  <p className="text-xs font-medium text-slate-500 mt-0.5">
                    {brand.sub}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Animated Client Success Metrics Strip */}
      <section
        ref={metricsRef}
        onMouseEnter={() => setMetricsTrigger((n) => n + 1)}
        className="py-12 sm:py-14 bg-white"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#F8FAFC] border border-slate-200/90 overflow-hidden grid grid-cols-2 lg:grid-cols-4">
            {successMetrics.map((m, idx) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.label}
                  className={`group p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-4 text-center sm:text-left hover:bg-white transition-colors ${
                    idx < 3
                      ? "border-b lg:border-b-0 border-slate-200/80"
                      : ""
                  } ${idx % 2 === 0 ? "border-r border-slate-200/80" : ""} ${
                    idx === 1 ? "lg:border-r lg:border-slate-200/80" : ""
                  } ${idx === 2 ? "border-b-0" : ""}`}
                >
                  <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200/85 text-blue-600 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white transition-all">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p
                      className="text-3xl sm:text-[34px] font-bold text-slate-950 group-hover:text-blue-700 leading-none tabular-nums transition-colors"
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                      }}
                    >
                      {m.staticValue ? (
                        m.staticValue
                      ) : (
                        <AnimatedMetric
                          target={m.target}
                          decimals={m.decimals}
                          suffix={m.suffix}
                          triggerKey={metricsTrigger}
                        />
                      )}
                    </p>
                    <p className="text-xs sm:text-[13px] font-semibold text-slate-500 mt-1.5">
                      {m.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Share Your Experience Mini CTA */}
      <section className="pb-12 sm:pb-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-[#F8FAFC] via-white to-blue-50/50 border border-slate-200/90 px-6 py-6 sm:px-8 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2
                className="text-lg sm:text-xl font-bold text-slate-950"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Worked with Sernite recently?
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                We&apos;d love to hear your feedback — reviews go live after a
                quick team check.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setForm(initialForm);
                setErrors({});
                setSubmitStatus(null);
                setModalOpen(true);
              }}
              className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-blue-700 bg-white border border-blue-200 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-colors cursor-pointer shrink-0"
            >
              <MessageSquarePlus className="w-4 h-4" />
              Submit a Review
            </button>
          </div>
        </div>
      </section>

      {/* 8. Bottom Dark-Slate CTA Banner */}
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
                Start Your Story
              </span>
              <h2
                className="text-2xl sm:text-4xl font-bold text-white tracking-[-0.02em] leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Ready to become our next success story?
              </h2>
              <p className="mt-3 text-sm sm:text-[15.5px] text-slate-300 leading-relaxed">
                Share your goals and get a tailored roadmap and estimate within
                24 hours.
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
                  to="/portfolio"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-white/10 hover:bg-white/18 border border-white/20 transition-colors"
                >
                  Explore Portfolio
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Submit Review Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="review-modal-title"
        >
          <div
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            onClick={() => setModalOpen(false)}
          />

          <div className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-slate-200 p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3 mb-5">
              <div>
                <h2
                  id="review-modal-title"
                  className="text-xl sm:text-2xl font-bold text-slate-950"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Share Your Experience
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Submitted reviews appear after quick admin approval.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close review modal"
                className="w-9 h-9 rounded-full bg-[#F8FAFC] border border-slate-200 text-slate-600 hover:text-slate-950 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitStatus && (
              <div
                role="alert"
                className={`mb-4 flex items-start gap-2 rounded-xl border px-4 py-3 text-sm ${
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

            <form onSubmit={handleSubmitReview} noValidate className="space-y-4">
              {/* Interactive Star Rating */}
              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Your Rating
                </span>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setForm((p) => ({ ...p, rating: star }))}
                      aria-label={`Rate ${star} stars`}
                      className="p-1 cursor-pointer"
                    >
                      <Star
                        className={`w-6 h-6 transition-colors ${
                          star <= form.rating
                            ? "fill-amber-400 text-amber-400"
                            : "text-slate-300"
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-xs font-bold text-slate-600 ml-2">
                    {form.rating}.0 / 5.0
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Your Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleField}
                    placeholder="Amit Verma"
                    className={inputClass(errors.name)}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-600">{errors.name}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Role / Designation
                  </label>
                  <input
                    name="role"
                    type="text"
                    value={form.role}
                    onChange={handleField}
                    placeholder="Founder / CTO"
                    className={inputClass(false)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Company <span className="text-rose-500">*</span>
                  </label>
                  <input
                    name="company"
                    type="text"
                    value={form.company}
                    onChange={handleField}
                    placeholder="Acme Tech"
                    className={inputClass(errors.company)}
                  />
                  {errors.company && (
                    <p className="mt-1 text-xs text-rose-600">
                      {errors.company}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Service Category
                  </label>
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleField}
                    className={inputClass(false)}
                  >
                    {filterCategories.slice(1).map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Project Type{" "}
                  <span className="text-slate-400 font-normal">(optional)</span>
                </label>
                <input
                  name="projectTag"
                  type="text"
                  value={form.projectTag}
                  onChange={handleField}
                  placeholder="e.g., E-commerce Web App"
                  className={inputClass(false)}
                />
              </div>

              <ImageUploadField
                label="Your Photo"
                value={form.avatarUrl}
                onChange={(url) => setForm((p) => ({ ...p, avatarUrl: url }))}
                endpoint="/upload/public-image"
                shape="circle"
                maxSizeMB={2}
                placeholder="https://example.com/your-photo.jpg"
              />

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Your Review <span className="text-rose-500">*</span>
                </label>
                <textarea
                  name="quote"
                  rows={4}
                  value={form.quote}
                  onChange={handleField}
                  placeholder="Share how working with Sernite helped your team or product..."
                  className={`${inputClass(errors.quote)} resize-y min-h-[100px]`}
                />
                {errors.quote && (
                  <p className="mt-1 text-xs text-rose-600">{errors.quote}</p>
                )}
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 shadow-[0_8px_20px_-8px_rgba(37,99,235,0.6)] cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Submit Review
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Testimonials;
