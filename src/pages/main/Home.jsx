import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Globe,
  Code2,
  Smartphone,
  TabletSmartphone,
  MonitorSmartphone,
  Cloud,
  Brain,
  Palette,
  ShoppingCart,
  Database,
  Play,
  CheckCircle2,
  Clock,
  Users,
  Target,
  CalendarCheck,
  ShieldCheck,
  MessageSquare,
  HeartPulse,
  Landmark,
  GraduationCap,
  ShoppingBag,
  Truck,
  Layers,
  Rocket,
  Building2,
  Star,
  Quote,
  Calendar,
} from "lucide-react";
import hero3dImg from "../../assets/hero-3d.jpg";
import aboutStudioImg from "../../assets/about-studio.jpg";
import finpulseImg from "../../assets/project-finpulse.jpg";
import kartnestImg from "../../assets/project-kartnest.jpg";
import medisyncImg from "../../assets/project-medisync.jpg";

/* -------------------------------------------------------------------------- */
/*                               HOMEPAGE DATA                                */
/* -------------------------------------------------------------------------- */

const whoWeAreHighlights = [
  {
    icon: Target,
    title: "Product-First Mindset",
    desc: "Every screen and API maps directly to real customer goals.",
  },
  {
    icon: Users,
    title: "Full-Stack Team",
    desc: "Design, web, mobile, and cloud engineers under one roof.",
  },
  {
    icon: CalendarCheck,
    title: "Weekly Milestones",
    desc: "Working demos every week so progress stays transparent.",
  },
  {
    icon: ShieldCheck,
    title: "Long-Term Support",
    desc: "Reliable updates, hosting help, and fixes after launch.",
  },
];

const heroTrustItems = [
  "50+ Projects Delivered",
  "30+ Global Clients",
  "99% Client Satisfaction",
  "24/7 Expert Support",
];

const serviceCategories = [
  "All",
  "Web & App",
  "Cloud & AI",
  "Design & Business",
];

const servicesList = [
  {
    num: "01",
    category: "Web & App",
    name: "Web Development",
    desc: "Fast, mobile-friendly websites and web apps built cleanly with React, Next.js, and Node.js.",
    tags: ["React", "Next.js", "REST APIs"],
    path: "/services/web-development",
    icon: Globe,
    span: "lg:col-span-7",
    featured: true,
  },
  {
    num: "02",
    category: "Web & App",
    name: "Software Development",
    desc: "Custom business software designed around how your team actually works.",
    path: "/services/software-development",
    icon: Code2,
    span: "lg:col-span-5",
  },
  {
    num: "03",
    category: "Web & App",
    name: "Mobile App Development",
    desc: "Smooth cross-platform apps running reliably on Android & iOS.",
    path: "/services/mobile-app-development",
    icon: Smartphone,
    span: "lg:col-span-4",
  },
  {
    num: "04",
    category: "Web & App",
    name: "Android App Development",
    desc: "Native Android applications built cleanly in Kotlin.",
    path: "/services/android-app-development",
    icon: TabletSmartphone,
    span: "lg:col-span-4",
  },
  {
    num: "05",
    category: "Web & App",
    name: "iOS App Development",
    desc: "Simple, fast iPhone and iPad apps crafted with Swift.",
    path: "/services/ios-app-development",
    icon: MonitorSmartphone,
    span: "lg:col-span-4",
  },
  {
    num: "06",
    category: "Cloud & AI",
    name: "Cloud Computing",
    desc: "Server setup, CI/CD pipelines, backups, and auto-scaling on AWS or Azure.",
    path: "/services/cloud-computing",
    icon: Cloud,
    span: "lg:col-span-5",
  },
  {
    num: "07",
    category: "Cloud & AI",
    name: "AI & Machine Learning",
    desc: "Practical automation, smart search, and AI helpers integrated smoothly into your tools.",
    tags: ["LLMs", "Automation", "Analytics"],
    path: "/services/ai-machine-learning",
    icon: Brain,
    span: "lg:col-span-7",
    featured: true,
  },
  {
    num: "08",
    category: "Design & Business",
    name: "UI/UX Design",
    desc: "Clean screens, clear user flows, and Figma prototypes.",
    path: "/services/ui-ux-design",
    icon: Palette,
    span: "lg:col-span-4",
  },
  {
    num: "09",
    category: "Design & Business",
    name: "E-commerce Development",
    desc: "Online stores with fast checkout and payment gateways.",
    path: "/services/ecommerce-development",
    icon: ShoppingCart,
    span: "lg:col-span-4",
  },
  {
    num: "10",
    category: "Design & Business",
    name: "Custom CRM & ERP",
    desc: "Internal dashboards for leads, staff, stock, and billing.",
    path: "/services/crm-erp-development",
    icon: Database,
    span: "lg:col-span-4",
  },
];

const workApproach = [
  {
    number: "01",
    title: "Direct communication",
    desc: "You speak straight with the people designing and building your project — no confusing hand-offs.",
    tag: "No middlemen",
    icon: MessageSquare,
  },
  {
    number: "02",
    title: "Clean, readable code",
    desc: "Structured and easy to maintain, so adding new features later never turns into a headache.",
    tag: "Easy to scale",
    icon: Code2,
  },
  {
    number: "03",
    title: "Weekly progress updates",
    desc: "Small, steady milestones with real working links every week so you can review things early.",
    tag: "Weekly demos",
    icon: CalendarCheck,
  },
  {
    number: "04",
    title: "Support after launch",
    desc: "We stay around for bug fixes, minor updates, hosting help, and questions after going live.",
    tag: "Post-launch care",
    icon: ShieldCheck,
  },
];

const techCategories = ["All", "Frontend", "Backend", "Mobile", "Database", "Cloud"];

const techTools = [
  { name: "React", category: "Frontend", abbr: "Re", hoverBadge: "group-hover:bg-sky-500 group-hover:text-white", hoverBorder: "hover:border-sky-300" },
  { name: "Next.js", category: "Frontend", abbr: "Nx", hoverBadge: "group-hover:bg-slate-900 group-hover:text-white", hoverBorder: "hover:border-slate-400" },
  { name: "TypeScript", category: "Frontend", abbr: "TS", hoverBadge: "group-hover:bg-blue-600 group-hover:text-white", hoverBorder: "hover:border-blue-300" },
  { name: "Tailwind CSS", category: "Frontend", abbr: "Tw", hoverBadge: "group-hover:bg-cyan-500 group-hover:text-white", hoverBorder: "hover:border-cyan-300" },
  { name: "Node.js", category: "Backend", abbr: "No", hoverBadge: "group-hover:bg-emerald-600 group-hover:text-white", hoverBorder: "hover:border-emerald-300" },
  { name: "Express.js", category: "Backend", abbr: "Ex", hoverBadge: "group-hover:bg-slate-800 group-hover:text-white", hoverBorder: "hover:border-slate-400" },
  { name: "Python", category: "Backend", abbr: "Py", hoverBadge: "group-hover:bg-amber-500 group-hover:text-white", hoverBorder: "hover:border-amber-300" },
  { name: "REST & GraphQL", category: "Backend", abbr: "GQ", hoverBadge: "group-hover:bg-pink-600 group-hover:text-white", hoverBorder: "hover:border-pink-300" },
  { name: "React Native", category: "Mobile", abbr: "RN", hoverBadge: "group-hover:bg-indigo-600 group-hover:text-white", hoverBorder: "hover:border-indigo-300" },
  { name: "Flutter", category: "Mobile", abbr: "Fl", hoverBadge: "group-hover:bg-sky-600 group-hover:text-white", hoverBorder: "hover:border-sky-300" },
  { name: "Kotlin", category: "Mobile", abbr: "Kt", hoverBadge: "group-hover:bg-violet-600 group-hover:text-white", hoverBorder: "hover:border-violet-300" },
  { name: "Swift", category: "Mobile", abbr: "Sw", hoverBadge: "group-hover:bg-orange-500 group-hover:text-white", hoverBorder: "hover:border-orange-300" },
  { name: "MongoDB", category: "Database", abbr: "Mg", hoverBadge: "group-hover:bg-green-600 group-hover:text-white", hoverBorder: "hover:border-green-300" },
  { name: "PostgreSQL", category: "Database", abbr: "PG", hoverBadge: "group-hover:bg-blue-700 group-hover:text-white", hoverBorder: "hover:border-blue-300" },
  { name: "Redis", category: "Database", abbr: "Rd", hoverBadge: "group-hover:bg-red-600 group-hover:text-white", hoverBorder: "hover:border-red-300" },
  { name: "AWS", category: "Cloud", abbr: "AW", hoverBadge: "group-hover:bg-amber-600 group-hover:text-white", hoverBorder: "hover:border-amber-300" },
  { name: "Docker", category: "Cloud", abbr: "Dk", hoverBadge: "group-hover:bg-sky-600 group-hover:text-white", hoverBorder: "hover:border-sky-300" },
  { name: "GitHub Actions", category: "Cloud", abbr: "GH", hoverBadge: "group-hover:bg-slate-900 group-hover:text-white", hoverBorder: "hover:border-slate-400" },
];

const recentProjects = [
  {
    id: "finpulse",
    label: "Fintech Web App",
    title: "FinPulse Reconciliation Portal",
    summary:
      "Replaced daily spreadsheet matching with a simple dashboard handling 12,000+ merchant records.",
    result: "Cut manual work by 60%",
    image: finpulseImg,
    alt: "FinPulse fintech analytics and reconciliation dashboard displayed on a silver laptop",
    link: "/case-studies",
  },
  {
    id: "kartnest",
    label: "E-commerce Store",
    title: "KartNest Online Storefront",
    summary:
      "Built a lightweight mobile-first store with faster product pages, UPI payments, and live order status.",
    result: "42% better mobile checkout",
    image: kartnestImg,
    alt: "KartNest mobile e-commerce storefront mockup on a smartphone beside a laptop",
    link: "/portfolio",
  },
  {
    id: "medisync",
    label: "Healthcare System",
    title: "MediSync Clinic Booking",
    summary:
      "Created appointment scheduling, patient history, and video consults for a network of 180+ clinics.",
    result: "Used daily by 180+ clinics",
    image: medisyncImg,
    alt: "MediSync telehealth appointment scheduling app displayed on a modern tablet",
    link: "/projects",
  },
];

const industries = [
  { name: "Healthcare", desc: "Telehealth & clinic tools", icon: HeartPulse },
  { name: "Finance & Fintech", desc: "Payments & reporting", icon: Landmark },
  { name: "Education", desc: "LMS & learning apps", icon: GraduationCap },
  { name: "Retail & E-commerce", desc: "Fast online stores", icon: ShoppingBag },
  { name: "Logistics", desc: "Fleet & order tracking", icon: Truck },
  { name: "SaaS Products", desc: "Subscription web apps", icon: Layers },
  { name: "Startups", desc: "MVP design to launch", icon: Rocket },
  { name: "Internal Operations", desc: "CRM, ERP & team portals", icon: Building2 },
];

const clientQuotes = [
  {
    id: 1,
    quote:
      "They understood our workflow quickly and delivered a dashboard our accounts team actually enjoys using every day.",
    name: "Aarav Mehta",
    role: "CTO, FinPulse Labs",
    initials: "AM",
    avatarBg: "bg-blue-600",
    rating: 5,
  },
  {
    id: 2,
    quote:
      "Our old site felt slow on phones. Sernite rebuilt the storefront cleanly and checkout conversions went up within the first month.",
    name: "Priya Nair",
    role: "Head of Digital, KartNest",
    initials: "PN",
    avatarBg: "bg-slate-900",
    rating: 5,
  },
  {
    id: 3,
    quote:
      "Good communication, realistic timelines, and no surprises on billing. They even helped train our clinic staff after launch.",
    name: "Rohan Deshmukh",
    role: "Co-Founder, MediSync",
    initials: "RD",
    avatarBg: "bg-sky-600",
    rating: 5,
  },
  {
    id: 4,
    quote:
      "We needed a custom CRM instead of paying for five separate tools. The team built exactly what we asked for and kept it simple.",
    name: "Neha Kulkarni",
    role: "Operations Lead, RouteGrid",
    initials: "NK",
    avatarBg: "bg-indigo-600",
    rating: 5,
  },
];

const blogPosts = [
  {
    slug: "scaling-mern-applications-for-enterprise",
    category: "Engineering",
    date: "18 Dec 2026",
    readTime: "6 min read",
    author: "Ankit Sharma",
    initials: "AS",
    icon: Code2,
    coverClass: "bg-gradient-to-br from-blue-50 via-sky-50 to-slate-100",
    title: "Keeping MERN apps fast as your database grows",
    excerpt:
      "Simple indexing habits, cleaner API responses, and caching basics that prevent slow pages later on.",
  },
  {
    slug: "practical-ai-workflows-for-businesses",
    category: "Automation",
    date: "10 Dec 2026",
    readTime: "5 min read",
    author: "Meera Joshi",
    initials: "MJ",
    icon: Brain,
    coverClass: "bg-gradient-to-br from-indigo-50 via-blue-50 to-slate-100",
    title: "Where simple AI tools actually save time in small teams",
    excerpt:
      "Practical examples like sorting support emails, summarizing documents, and faster internal search.",
  },
  {
    slug: "ui-ux-patterns-that-boost-conversions",
    category: "Design",
    date: "02 Dec 2026",
    readTime: "4 min read",
    author: "Kabir Verma",
    initials: "KV",
    icon: Palette,
    coverClass: "bg-gradient-to-br from-sky-50 via-slate-50 to-blue-50",
    title: "Why simple interfaces usually perform better than flashy ones",
    excerpt:
      "How readable text, steady spacing, and fewer distractions help visitors finish what they came to do.",
  },
];

/* -------------------------------------------------------------------------- */
/*                               HOME COMPONENT                               */
/* -------------------------------------------------------------------------- */

const Home = () => {
  const [selectedServiceCat, setSelectedServiceCat] = useState("All");
  const [selectedTech, setSelectedTech] = useState("All");
  const [quoteStart, setQuoteStart] = useState(0);

  const filteredServices =
    selectedServiceCat === "All"
      ? servicesList
      : servicesList.filter((item) => item.category === selectedServiceCat);

  const filteredTools =
    selectedTech === "All"
      ? techTools
      : techTools.filter((tool) => tool.category === selectedTech);

  const visibleQuotes = [0, 1, 2].map(
    (offset) => clientQuotes[(quoteStart + offset) % clientQuotes.length]
  );

  const prevQuotes = () => {
    setQuoteStart((prev) => (prev - 1 + clientQuotes.length) % clientQuotes.length);
  };

  const nextQuotes = () => {
    setQuoteStart((prev) => (prev + 1) % clientQuotes.length);
  };

  return (
    <div className="w-full bg-white text-slate-900">
      {/* 1. Hero Section — pure crisp white + royal blue + 3D glass workspace */}
      <section className="relative overflow-hidden bg-white border-b border-slate-200/80">
        {/* Ultra-subtle cool gray decorative wave lines */}
        <svg
          className="pointer-events-none absolute -top-10 -right-10 w-[520px] h-[340px] text-slate-200/60"
          viewBox="0 0 520 340"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M60 -20C140 90 280 120 540 60"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M90 -10C170 110 310 140 540 90"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M120 0C200 130 340 165 540 120"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
        <svg
          className="pointer-events-none absolute -bottom-12 -left-12 w-[420px] h-[260px] text-slate-200/60"
          viewBox="0 0 420 260"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M-20 40C120 60 220 150 380 280"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M-20 75C105 95 200 175 340 280"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M-20 110C90 130 180 200 300 280"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6">
              {/* Crisp White/Blue Pill Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold tracking-[0.07em] uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                <span>Sernite Technology Services &middot; Full-Stack IT</span>
              </div>

              {/* Editorial Serif Headline — Exact user text */}
              <h1
                className="text-[38px] sm:text-5xl lg:text-[56px] font-bold text-slate-950 leading-[1.12] tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Building Scalable{" "}
                <span className="relative inline-block text-blue-700">
                  Digital Products
                  <svg
                    className="absolute -bottom-1 left-0 w-full h-2.5 text-blue-300"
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
                That Drive Growth
              </h1>

              {/* Subheadline — Exact user text */}
              <p className="text-[15px] sm:text-[17px] text-slate-600 leading-relaxed max-w-[540px]">
                Sernite delivers end-to-end full-stack technology services,
                custom web and mobile apps, cloud infrastructure, and AI/ML
                solutions engineered for performance and scale.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/request-quote"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-200/80 transition-all duration-200"
                >
                  Get a Free Quote
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href="#services"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-900 bg-white border border-slate-200 hover:border-blue-200 hover:bg-slate-50 shadow-xs transition-all duration-200"
                >
                  <Play className="w-3.5 h-3.5 text-blue-600" />
                  Explore Services
                </a>

                <div className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700">
                  <Clock className="w-3.5 h-3.5 text-blue-600" />
                  <span>24h Response</span>
                </div>
              </div>

              {/* Clean White Trust Card — Exact 4 checkmark items */}
              <div className="pt-2">
                <div className="rounded-2xl bg-white border border-slate-200/90 px-5 py-4 shadow-[0_10px_30px_-14px_rgba(15,23,42,0.08)]">
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                    {heroTrustItems.map((label) => (
                      <div
                        key={label}
                        className="flex items-center gap-2 text-[13px] font-medium text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                        <span>{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Seamless 3D Isometric Glass Illustration */}
            <div className="lg:col-span-6 relative flex items-center justify-center">
              <div className="relative w-full max-w-[600px] mx-auto">
                <img
                  src={hero3dImg}
                  alt="3D isometric workspace showcasing Sernite web, mobile, cloud, and database engineering"
                  className="w-full h-auto object-contain mix-blend-multiply brightness-[1.045] contrast-[1.02] select-none pointer-events-none scale-[1.03] lg:scale-[1.06]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who We Are — matched height image with diagonal corner accents + full points */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left: Image matched cleanly to right column height with top-left & bottom-right corner design */}
            <div className="lg:col-span-5 relative flex">
              {/* Top-left designer corner bracket */}
              <div
                className="pointer-events-none hidden sm:block absolute -top-3 -left-3 w-20 h-20 border-t-[3px] border-l-[3px] border-blue-600 rounded-tl-3xl z-0"
                aria-hidden="true"
              />
              {/* Top-left soft decorative dot accent */}
              <div
                className="pointer-events-none hidden sm:grid grid-cols-3 gap-1.5 absolute -top-2.5 left-20 z-0 opacity-45"
                aria-hidden="true"
              >
                {Array.from({ length: 6 }).map((_, i) => (
                  <span key={i} className="w-1 h-1 rounded-full bg-blue-600" />
                ))}
              </div>

              {/* Bottom-right designer corner bracket */}
              <div
                className="pointer-events-none hidden sm:block absolute -bottom-3 -right-3 w-20 h-20 border-b-[3px] border-r-[3px] border-blue-600 rounded-br-3xl z-0"
                aria-hidden="true"
              />
              {/* Bottom-left subtle offset tinted shape */}
              <div
                className="pointer-events-none hidden sm:block absolute -bottom-3 left-6 w-24 h-6 rounded-b-xl bg-blue-100/80 z-0"
                aria-hidden="true"
              />

              {/* Main Framed Image */}
              <div className="relative z-10 w-full min-h-[280px] lg:min-h-0 rounded-2xl overflow-hidden bg-slate-200 border border-slate-200/90 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.16)]">
                <img
                  src={aboutStudioImg}
                  alt="Minimalist white and blue glass software studio at Sernite"
                  className="absolute inset-0 w-full h-full object-cover object-center block"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />

                {/* Top-left corner tag */}
                <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-semibold text-slate-800 border border-white/70 shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                  Sernite Studio
                </span>

                {/* Bottom-right corner stat pill */}
                <div className="absolute bottom-3.5 right-3.5 bg-white/92 backdrop-blur-md rounded-xl border border-white/80 shadow-sm px-3.5 py-2 flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-sm font-extrabold text-blue-600 leading-none">
                      6+ yrs
                    </p>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      Experience
                    </p>
                  </div>
                  <div className="w-px h-6 bg-slate-200" aria-hidden="true" />
                  <div className="text-right">
                    <p className="text-sm font-extrabold text-slate-950 leading-none">
                      40+
                    </p>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      Team size
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Exact Story + 4 Highlight Points + CTAs aligned cleanly within image height */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-5 lg:py-1">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                  <span>Who we are</span>
                </div>

                <h2
                  className="mt-3 text-3xl sm:text-[36px] font-bold text-slate-950 leading-[1.15] tracking-[-0.02em]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Honest engineering for real businesses.
                </h2>
              </div>

              <div className="space-y-2.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                <p>
                  We started Sernite with a simple belief: building software
                  shouldn&apos;t feel slow, confusing, or overpriced. Most teams
                  just want a product that looks clean, loads fast, and solves
                  an everyday business problem.
                </p>
                <p>
                  Whether you are launching your first MVP, rebuilding an older
                  site, or replacing manual spreadsheets with an internal
                  platform, we handle design, development, cloud setup, and
                  ongoing care under one roof.
                </p>
              </div>

              {/* 2x2 Compact Highlight Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {whoWeAreHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-xl bg-white border border-slate-200/80 p-3.5 hover:border-blue-200 hover:shadow-sm transition-all duration-200"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-slate-900 leading-snug">
                            {item.title}
                          </h3>
                          <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Action Buttons */}
              <div className="pt-1 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm shadow-blue-200 transition-colors"
                >
                  More about us
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/team"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-blue-700 transition-colors"
                >
                  Meet our team
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services (All 10 — interactive 3-column designer cards) */}
      <section id="services" className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header + Filter Bar */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                <span>Our Services</span>
              </div>
              <h2
                className="text-3xl sm:text-4xl font-bold text-slate-950 tracking-[-0.02em] leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                What we can build for you
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600">
                Ten focused services across web, mobile, cloud, AI, and
                enterprise tools — pick one or combine them into a custom team.
              </p>
            </div>

            <Link
              to="/services"
              className="self-start lg:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-blue-700 bg-blue-50/70 border border-blue-100 hover:bg-blue-100/70 transition-colors shrink-0"
            >
              View all services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Interactive Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {serviceCategories.map((cat) => {
              const active = selectedServiceCat === cat;
              const count =
                cat === "All"
                  ? servicesList.length
                  : servicesList.filter((s) => s.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedServiceCat(cat)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${
                    active
                      ? "bg-blue-600 text-white shadow-sm shadow-blue-200"
                      : "bg-slate-100/90 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[11px] font-semibold px-1.5 py-0.5 rounded-md ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-white text-slate-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Asymmetric Bento Card Grid (chhote-bade alternating rows) */}
          <div
            className={
              selectedServiceCat === "All"
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4"
                : filteredServices.length === 2
                  ? "grid grid-cols-1 sm:grid-cols-2 gap-4"
                  : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            }
          >
            {filteredServices.map((service) => {
              const Icon = service.icon;
              const isWide = selectedServiceCat === "All" && service.featured;
              const spanClass =
                selectedServiceCat === "All"
                  ? `${service.span} ${isWide ? "sm:col-span-2" : ""}`
                  : "";

              return (
                <Link
                  key={service.path}
                  to={service.path}
                  className={`${spanClass} group relative overflow-hidden flex flex-col justify-between p-5 rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 ${
                    isWide
                      ? "bg-gradient-to-br from-blue-50/75 via-white to-white border-blue-200/80 hover:border-blue-400 hover:shadow-[0_14px_32px_-16px_rgba(37,99,235,0.28)]"
                      : "bg-white border-slate-200/90 hover:border-blue-300 hover:shadow-[0_14px_30px_-16px_rgba(15,23,42,0.14)]"
                  }`}
                >
                  {/* Animated top accent line */}
                  <span
                    className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                    aria-hidden="true"
                  />

                  {/* Subtle decorative corner glow for wide featured cards */}
                  {isWide && (
                    <span
                      className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full bg-blue-100/70 blur-2xl"
                      aria-hidden="true"
                    />
                  )}

                  <div className="relative">
                    {/* Compact top row: Icon + Title inline or compact badge */}
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-9 h-9 rounded-xl shrink-0 flex items-center justify-center transition-all duration-200 ${
                            isWide
                              ? "bg-blue-600 text-white shadow-sm shadow-blue-200"
                              : "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white"
                          }`}
                        >
                          <Icon className="w-[18px] h-[18px]" />
                        </div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-600/80 truncate">
                          {service.category}
                        </span>
                      </div>

                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-700 transition-colors shrink-0">
                        {service.num}
                      </span>
                    </div>

                    <h3
                      className={`font-bold text-slate-950 group-hover:text-blue-700 transition-colors leading-snug ${
                        isWide ? "text-lg sm:text-xl" : "text-[16px]"
                      }`}
                    >
                      {service.name}
                    </h3>
                    <p
                      className={`mt-1.5 text-[13.5px] text-slate-600 leading-relaxed ${
                        isWide ? "max-w-lg" : ""
                      }`}
                    >
                      {service.desc}
                    </p>
                  </div>

                  {/* Compact Bottom Row */}
                  <div className="relative mt-4 pt-3 border-t border-slate-100/90 flex items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {service.tags && isWide ? (
                        service.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-white border border-blue-100 text-blue-700"
                          >
                            {tag}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs font-semibold text-slate-700 group-hover:text-blue-700 transition-colors">
                          Explore service
                        </span>
                      )}
                    </div>

                    <span className="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center shrink-0 transition-all duration-200">
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </Link>
              );
            })}

            {/* Slim Full-Width Consultation Strip on All tab */}
            {selectedServiceCat === "All" && (
              <div className="sm:col-span-2 lg:col-span-12 relative overflow-hidden rounded-2xl px-6 py-5 bg-gradient-to-r from-blue-600 via-blue-700 to-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md shadow-blue-200/50">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                  <span className="self-start sm:self-auto px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/15 border border-white/20 text-blue-50 shrink-0">
                    Custom Project?
                  </span>
                  <p className="text-sm sm:text-[15px] font-medium text-white">
                    Not sure which service fits your idea?{" "}
                    <span className="text-blue-100 font-normal">
                      Get a clear roadmap &amp; estimate within 24 hours.
                    </span>
                  </p>
                </div>

                <Link
                  to="/request-quote"
                  className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-blue-700 bg-white hover:bg-blue-50 shadow-sm transition-colors shrink-0"
                >
                  Get a Free Quote
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Sernite — compact single-row 4-column strip */}
      <section className="py-10 sm:py-12 lg:py-14 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-blue-700 mb-1.5">
                Why work with us
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Simple process, dependable results.
              </h2>
            </div>

            <Link
              to="/request-quote"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors shrink-0"
            >
              Start a project
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200/90 shadow-xs overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {workApproach.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.number}
                  className={`p-5 transition-colors duration-200 hover:bg-blue-50/40 ${
                    idx < 3 ? "border-b lg:border-b-0 lg:border-r border-slate-100" : ""
                  } ${idx === 1 ? "sm:border-b sm:border-r-0 lg:border-r" : ""} ${
                    idx === 0 ? "sm:border-r" : ""
                  } ${idx === 2 ? "sm:border-b-0 sm:border-r" : ""}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-bold text-slate-400">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="text-[15px] font-bold text-slate-900 leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Tech Stack — compact monogram tiles + interactive category pills */}
      <section className="py-12 sm:py-14 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                <span>Tools we use</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Our everyday technology stack
              </h2>
              <p className="mt-1.5 text-sm sm:text-[15px] text-slate-600">
                Well-supported tools chosen for speed, reliability, and easy
                long-term maintenance.
              </p>
            </div>

            {/* Interactive Category Pills */}
            <div className="flex flex-wrap gap-1.5">
              {techCategories.map((cat) => {
                const active = selectedTech === cat;
                const count =
                  cat === "All"
                    ? techTools.length
                    : techTools.filter((t) => t.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedTech(cat)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-[13px] font-medium transition-all duration-200 cursor-pointer ${
                      active
                        ? "bg-blue-600 text-white shadow-sm shadow-blue-200"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        active
                          ? "bg-white/20 text-white"
                          : "bg-white text-slate-500"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sleek Compact 6-Column Grid (18 tools = exact 3 rows of 6 on desktop) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {filteredTools.map((tool) => (
              <div
                key={tool.name}
                className={`group flex items-center gap-3 p-3 rounded-xl bg-[#F8FAFC] hover:bg-white border border-slate-200/80 shadow-xs hover:shadow-[0_10px_24px_-14px_rgba(15,23,42,0.16)] hover:-translate-y-0.5 transition-all duration-200 ${tool.hoverBorder}`}
              >
                <div
                  className={`w-9 h-9 rounded-lg bg-white border border-slate-200/80 group-hover:border-transparent text-slate-600 flex items-center justify-center text-xs font-extrabold tracking-tight shrink-0 transition-all duration-200 ${tool.hoverBadge}`}
                >
                  {tool.abbr}
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-slate-900 truncate leading-tight">
                    {tool.name}
                  </p>
                  <p className="text-[11px] text-slate-500 truncate mt-0.5">
                    {tool.category}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Featured Projects — sleek image cards */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                <span>Recent Work</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Selected projects we&apos;ve shipped
              </h2>
            </div>

            <Link
              to="/portfolio"
              className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-blue-700 bg-white border border-slate-200 hover:border-blue-200 hover:bg-blue-50/60 transition-colors shrink-0"
            >
              View full portfolio
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentProjects.map((project) => (
              <Link
                key={project.id}
                to={project.link}
                className="group rounded-2xl bg-white border border-slate-200/90 overflow-hidden hover:border-blue-300 hover:shadow-[0_18px_40px_-18px_rgba(37,99,235,0.22)] hover:-translate-y-1 transition-all duration-200 flex flex-col"
              >
                {/* Project Mockup Image */}
                <div className="relative overflow-hidden bg-slate-100 border-b border-slate-100">
                  <img
                    src={project.image}
                    alt={project.alt}
                    className="w-full aspect-[16/10] object-cover object-center block group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/92 backdrop-blur-md text-slate-800 border border-white/80 shadow-xs">
                    {project.label}
                  </span>
                </div>

                {/* Crisp Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-blue-50 text-blue-700 mb-2.5">
                      <CheckCircle2 className="w-3 h-3 shrink-0" />
                      {project.result}
                    </span>

                    <h3 className="text-lg font-bold text-slate-950 group-hover:text-blue-700 transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] text-slate-600 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-slate-800 group-hover:text-blue-700 transition-colors">
                    <span>Read case study</span>
                    <span className="w-7 h-7 rounded-lg bg-slate-100 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-colors">
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Industries — compact 4x2 icon tiles */}
      <section className="py-12 sm:py-14 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                <span>Industries</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Teams we regularly work with
              </h2>
              <p className="mt-1.5 text-sm sm:text-[15px] text-slate-600">
                Practical software shaped around the workflows of your sector.
              </p>
            </div>

            <Link
              to="/industries"
              className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-blue-700 bg-blue-50/70 border border-blue-100 hover:bg-blue-100/70 transition-colors shrink-0"
            >
              Explore industries
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {industries.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to="/industries"
                  className="group flex items-center justify-between gap-3 p-4 rounded-2xl bg-[#F8FAFC] hover:bg-white border border-slate-200/85 hover:border-blue-300 hover:shadow-[0_12px_28px_-14px_rgba(37,99,235,0.2)] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 text-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 flex items-center justify-center shrink-0 transition-all duration-200">
                      <Icon className="w-[18px] h-[18px]" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors truncate">
                        {item.name}
                      </h3>
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 group-hover:translate-x-0.5 shrink-0 transition-all" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Client Feedback — clean 3-card slider */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-9">
            <div className="max-w-xl">
              <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                  Client Feedback
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-semibold text-slate-700">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  5.0 across 30+ teams
                </span>
              </div>
              <h2
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                What clients say about working with us
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={prevQuotes}
                aria-label="Previous feedback"
                className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:border-blue-300 hover:text-blue-600 shadow-xs transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextQuotes}
                aria-label="Next feedback"
                className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:border-blue-300 hover:text-blue-600 shadow-xs transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {visibleQuotes.map((item) => (
              <figure
                key={item.id}
                className="group rounded-2xl bg-white border border-slate-200/90 p-6 hover:border-blue-300 hover:shadow-[0_14px_34px_-16px_rgba(37,99,235,0.2)] transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-blue-100 group-hover:text-blue-200 transition-colors" />
                  </div>

                  <blockquote className="text-sm sm:text-[14.5px] text-slate-700 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full ${item.avatarBg} text-white text-xs font-bold flex items-center justify-center shrink-0`}
                  >
                    {item.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <p className="text-sm font-bold text-slate-900 truncate">
                        {item.name}
                      </p>
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    </div>
                    <p className="text-xs text-slate-500 truncate">
                      {item.role}
                    </p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Slide Dots */}
          <div className="mt-7 flex items-center justify-center gap-1.5">
            {clientQuotes.map((q, idx) => (
              <button
                key={q.id}
                type="button"
                onClick={() => setQuoteStart(idx)}
                aria-label={`Show feedback ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                  quoteStart === idx
                    ? "w-6 bg-blue-600"
                    : "w-1.5 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 9. Latest Blog Posts — crisp editorial article cards */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                <span>Blog</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Notes from our team
              </h2>
              <p className="mt-1.5 text-sm sm:text-[15px] text-slate-600">
                Practical guides on web engineering, automation, and clean UI.
              </p>
            </div>

            <Link
              to="/blogs"
              className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-blue-700 bg-blue-50/70 border border-blue-100 hover:bg-blue-100/70 transition-colors shrink-0"
            >
              Read all articles
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {blogPosts.map((post) => {
              const Icon = post.icon;
              return (
                <article
                  key={post.slug}
                  className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 hover:shadow-[0_16px_36px_-18px_rgba(37,99,235,0.2)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col"
                >
                  {/* Animated thin top hover bar */}
                  <span
                    className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] bg-blue-600 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 z-10"
                    aria-hidden="true"
                  />

                  {/* Soft Light Cover Header */}
                  <div
                    className={`relative px-5 py-5 border-b border-slate-100 flex items-center justify-between overflow-hidden ${post.coverClass}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-white border border-blue-100 text-blue-600 flex items-center justify-center shadow-xs group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-colors duration-200">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/90 text-blue-700 border border-blue-100/80">
                        {post.category}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 bg-white/80 px-2.5 py-1 rounded-lg border border-slate-200/70">
                      <Clock className="w-3 h-3 text-slate-400" />
                      {post.readTime}
                    </span>
                  </div>

                  {/* Article Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-xs text-slate-500 mb-2.5">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span>{post.date}</span>
                      </div>

                      <h3 className="text-[17px] font-bold text-slate-950 leading-snug group-hover:text-blue-700 transition-colors">
                        <Link to={`/blogs/${post.slug}`}>{post.title}</Link>
                      </h3>
                      <p className="mt-2 text-[13.5px] text-slate-600 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>

                    {/* Author + Read Link */}
                    <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-7 h-7 rounded-full bg-slate-900 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                          {post.initials}
                        </div>
                        <span className="text-xs font-medium text-slate-700 truncate">
                          {post.author}
                        </span>
                      </div>

                      <Link
                        to={`/blogs/${post.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800 shrink-0"
                      >
                        Read
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Clean Pre-Footer CTA */}
      <section className="pb-16 sm:pb-20 lg:pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-slate-900 px-6 py-12 sm:px-12 sm:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Planning a new website or software project?
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                Send us a short note about what you need. We&apos;ll reply with
                honest timelines and a clear estimate.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/request-quote"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold text-slate-900 bg-white hover:bg-slate-100 transition-colors"
              >
                Request a quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium text-white border border-slate-700 hover:border-slate-500 transition-colors"
              >
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
