import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowDown,
  ChevronRight,
  ChevronDown,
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
  Search,
  Layout,
  Rocket,
  CheckCircle2,
  Layers,
  Users,
  Headphones,
  Sparkles,
} from "lucide-react";
import servicesHeroBg from "../../assets/about-hero-bg.jpg";

/* -------------------------------------------------------------------------- */
/*                             OUR SERVICES DATA                              */
/* -------------------------------------------------------------------------- */

const serviceCategories = [
  "All Services",
  "Web & Software",
  "Mobile Apps",
  "Cloud & AI",
  "Design & Business",
];

const allServices = [
  {
    num: "01",
    category: "Web & Software",
    name: "Web Development Services",
    desc: "Fast, responsive websites and web applications built to load quickly and convert visitors into customers.",
    tags: ["React.js", "Next.js", "Scalable APIs"],
    path: "/services/web-development",
    icon: Globe,
  },
  {
    num: "02",
    category: "Web & Software",
    name: "Software Development Services",
    desc: "Custom business software designed around your internal workflows to remove manual work and bottlenecks.",
    tags: ["Node.js", "Express.js", "Microservices"],
    path: "/services/software-development",
    icon: Code2,
  },
  {
    num: "03",
    category: "Mobile Apps",
    name: "Mobile App Development",
    desc: "Cross-platform apps delivering smooth, consistent experiences on both Android and iOS from one codebase.",
    tags: ["React Native", "Flutter", "Push Alerts"],
    path: "/services/mobile-app-development",
    icon: Smartphone,
  },
  {
    num: "04",
    category: "Mobile Apps",
    name: "Android App Development",
    desc: "Native Android applications built cleanly in Kotlin for speed, reliability, and broad device coverage.",
    tags: ["Kotlin", "Play Store", "Offline Sync"],
    path: "/services/android-app-development",
    icon: TabletSmartphone,
  },
  {
    num: "05",
    category: "Mobile Apps",
    name: "iOS App Development",
    desc: "Crisp, high-performance iPhone and iPad apps crafted with Swift and native Apple design guidelines.",
    tags: ["Swift", "App Store", "Core Data"],
    path: "/services/ios-app-development",
    icon: MonitorSmartphone,
  },
  {
    num: "06",
    category: "Cloud & AI",
    name: "Cloud Computing Services",
    desc: "Secure cloud setup, automated deployments, backups, and cost-efficient scaling on AWS or Azure.",
    tags: ["AWS", "Docker", "CI/CD Pipelines"],
    path: "/services/cloud-computing",
    icon: Cloud,
  },
  {
    num: "07",
    category: "Cloud & AI",
    name: "AI & Machine Learning",
    desc: "Practical AI helpers, smart document search, and workflow automation built directly into your products.",
    tags: ["LLMs", "Python", "Smart Search"],
    path: "/services/ai-machine-learning",
    icon: Brain,
  },
  {
    num: "08",
    category: "Design & Business",
    name: "UI/UX Design Services",
    desc: "Clean product screens, clickable Figma prototypes, and clear user flows validated before development.",
    tags: ["Figma", "Wireframes", "Design Systems"],
    path: "/services/ui-ux-design",
    icon: Palette,
  },
  {
    num: "09",
    category: "Design & Business",
    name: "E-commerce Development",
    desc: "High-converting online stores with fast product pages, UPI/card checkout, and order tracking.",
    tags: ["Payments", "Cart & Checkout", "Inventory"],
    path: "/services/ecommerce-development",
    icon: ShoppingCart,
  },
  {
    num: "10",
    category: "Design & Business",
    name: "Custom CRM & ERP Development",
    desc: "Unified dashboards to manage sales leads, billing, staff roles, inventory, and daily reporting.",
    tags: ["MongoDB", "Admin Panels", "Analytics"],
    path: "/services/crm-erp-development",
    icon: Database,
  },
];

const deliverySteps = [
  {
    num: "01",
    icon: Search,
    title: "Requirement & Strategy",
    desc: "Align on business goals, core features, scope, and a realistic delivery schedule.",
    deliverable: "Scope doc & estimate",
  },
  {
    num: "02",
    icon: Layout,
    title: "UI/UX & Prototyping",
    desc: "Create clean wireframes, interactive screens, database models, and API plans.",
    deliverable: "Figma design & architecture",
  },
  {
    num: "03",
    icon: Code2,
    title: "Agile Development & QA",
    desc: "Build in clean weekly sprints with code reviews, automated checks, and live demos.",
    deliverable: "Tested staging build",
  },
  {
    num: "04",
    icon: Rocket,
    title: "Deployment & Support",
    desc: "Smooth cloud launch, monitoring setup, documentation, and ongoing maintenance.",
    deliverable: "Live app & SLA care",
  },
];

const techGroups = [
  {
    title: "Frontend",
    subtitle: "Fast, responsive UIs",
    icon: Globe,
    items: [
      { name: "React.js", abbr: "Re", hover: "hover:border-sky-300 hover:text-sky-700 hover:bg-sky-50/70" },
      { name: "Next.js", abbr: "Nx", hover: "hover:border-slate-400 hover:text-slate-900 hover:bg-slate-100" },
      { name: "TypeScript", abbr: "TS", hover: "hover:border-blue-300 hover:text-blue-700 hover:bg-blue-50/70" },
      { name: "Tailwind CSS", abbr: "Tw", hover: "hover:border-cyan-300 hover:text-cyan-700 hover:bg-cyan-50/70" },
    ],
  },
  {
    title: "Backend",
    subtitle: "Secure APIs & logic",
    icon: Code2,
    items: [
      { name: "Node.js", abbr: "No", hover: "hover:border-emerald-300 hover:text-emerald-700 hover:bg-emerald-50/70" },
      { name: "Express.js", abbr: "Ex", hover: "hover:border-slate-400 hover:text-slate-900 hover:bg-slate-100" },
      { name: "Python", abbr: "Py", hover: "hover:border-amber-300 hover:text-amber-700 hover:bg-amber-50/70" },
      { name: "REST APIs", abbr: "AP", hover: "hover:border-indigo-300 hover:text-indigo-700 hover:bg-indigo-50/70" },
    ],
  },
  {
    title: "Mobile",
    subtitle: "Android & iOS apps",
    icon: Smartphone,
    items: [
      { name: "Kotlin", abbr: "Kt", hover: "hover:border-violet-300 hover:text-violet-700 hover:bg-violet-50/70" },
      { name: "Swift", abbr: "Sw", hover: "hover:border-orange-300 hover:text-orange-700 hover:bg-orange-50/70" },
      { name: "React Native", abbr: "RN", hover: "hover:border-blue-300 hover:text-blue-700 hover:bg-blue-50/70" },
      { name: "Flutter", abbr: "Fl", hover: "hover:border-sky-300 hover:text-sky-700 hover:bg-sky-50/70" },
    ],
  },
  {
    title: "Database & Cloud",
    subtitle: "Scale & reliability",
    icon: Database,
    items: [
      { name: "MongoDB", abbr: "Mg", hover: "hover:border-green-300 hover:text-green-700 hover:bg-green-50/70" },
      { name: "AWS", abbr: "AW", hover: "hover:border-amber-300 hover:text-amber-700 hover:bg-amber-50/70" },
      { name: "Docker", abbr: "Dk", hover: "hover:border-sky-300 hover:text-sky-700 hover:bg-sky-50/70" },
      { name: "Firebase", abbr: "Fb", hover: "hover:border-orange-300 hover:text-orange-700 hover:bg-orange-50/70" },
    ],
  },
];

const engagementModels = [
  {
    title: "Fixed-Price Project",
    subtitle: "Best for clear scope & budget",
    timeline: "2–8 Weeks",
    icon: Layers,
    featured: false,
    points: [
      "Defined deliverables & milestones",
      "Transparent upfront pricing",
      "Ideal for MVPs & company sites",
      "Full source code handover",
    ],
    cta: "Request a Quote",
    link: "/request-quote",
  },
  {
    title: "Dedicated Team",
    subtitle: "Best for growing startups & scale-ups",
    timeline: "Monthly Sprint",
    icon: Users,
    featured: true,
    badge: "Most Popular",
    points: [
      "Developers & designers working full-time",
      "Direct Slack/Meet communication",
      "Flexible monthly sprint roadmap",
      "Seamless scaling up or down",
    ],
    cta: "Hire a Team",
    link: "/request-quote",
  },
  {
    title: "Maintenance & Support",
    subtitle: "Best for existing websites & apps",
    timeline: "Flexible SLA",
    icon: Headphones,
    featured: false,
    points: [
      "Bug fixes & security updates",
      "Performance tuning & backups",
      "Small feature enhancements",
      "Fast SLA-backed response times",
    ],
    cta: "Get Support",
    link: "/contact",
  },
];

const faqs = [
  {
    q: "How long does a typical website or app project take?",
    a: "A clean company website usually takes 2–4 weeks. Custom web apps, mobile apps, or CRM/ERP platforms generally take 6–12 weeks depending on features and integrations.",
  },
  {
    q: "Do we get full ownership of the source code?",
    a: "Yes. Once project milestones are complete, you receive 100% ownership of the Git repository, design files, deployment setup, and technical documentation.",
  },
  {
    q: "Do you provide support and updates after launch?",
    a: "Absolutely. Every build includes a post-launch warranty window, and you can continue with an affordable monthly maintenance plan for updates, backups, and monitoring.",
  },
  {
    q: "How will we track progress during development?",
    a: "We work in weekly sprints with a live staging URL and direct access to the engineers and designers building your product — so you see real progress every week.",
  },
  {
    q: "Can you upgrade or fix our existing MERN / React / Mobile app?",
    a: "Yes. We regularly audit, optimize, redesign, and add new features to existing applications without forcing a costly rebuild from scratch.",
  },
];

/* -------------------------------------------------------------------------- */
/*                           OUR SERVICES COMPONENT                           */
/* -------------------------------------------------------------------------- */

const OurServices = () => {
  const [selectedCategory, setSelectedCategory] = useState("All Services");
  const [openFaq, setOpenFaq] = useState(0);

  const filteredServices =
    selectedCategory === "All Services"
      ? allServices
      : allServices.filter((s) => s.category === selectedCategory);

  return (
    <div className="w-full bg-white text-slate-900">
      {/* 1. Page Hero Banner — 380px centered banner over glass HQ bg */}
      <section className="relative overflow-hidden border-b border-slate-200/80 min-h-[300px] sm:min-h-[340px] lg:h-[380px] flex items-center justify-center">
        <img
          src={servicesHeroBg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.02]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/75 via-white/80 to-[#F8FAFC]/95"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_65%_at_50%_50%,rgba(255,255,255,0.9)_0%,rgba(255,255,255,0)_100%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none hidden sm:block absolute top-4 left-5 w-10 h-10 border-t-2 border-l-2 border-blue-600/35 rounded-tl-xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none hidden sm:block absolute bottom-4 right-5 w-10 h-10 border-b-2 border-r-2 border-blue-600/35 rounded-br-xl"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-3.5">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 backdrop-blur-md border border-slate-200/80 text-[11px] font-medium text-slate-600 shadow-xs"
            >
              <Link to="/" className="hover:text-blue-700 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3 h-3 text-slate-400" />
              <span className="text-slate-900 font-semibold">Our Services</span>
            </nav>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50/95 backdrop-blur-sm border border-blue-200/80 text-blue-700 text-[10px] font-semibold uppercase tracking-[0.08em]">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              End-to-End IT Solutions
            </span>
          </div>

          <h1
            className="text-2xl sm:text-4xl lg:text-[44px] font-bold text-slate-950 tracking-[-0.02em] leading-[1.15]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Technology Services Built to{" "}
            <span className="relative inline-block text-blue-700">
              Scale Your Business
              <svg
                className="absolute -bottom-1 left-0 w-full h-2 text-blue-300"
                viewBox="0 0 340 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8.5C88 2.5 244 2.5 338 8"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            .
          </h1>

          <p className="mt-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed max-w-2xl mx-auto">
            From startups to enterprises — custom web apps, mobile products,
            cloud infrastructure, and AI solutions under one roof.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/request-quote"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-200/80 transition-colors"
            >
              Request a Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#services-hub"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-800 bg-white/90 backdrop-blur-sm border border-slate-200 hover:border-blue-200 hover:bg-white shadow-xs transition-colors"
            >
              Explore Below
              <ArrowDown className="w-4 h-4 text-blue-600" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. Category Filter Bar + 3. Main 10 Services Hub Grid */}
      <section id="services-hub" className="py-14 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                Service Hub
              </span>
              <h2
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Explore all 10 specialized services
              </h2>
            </div>

            {/* Interactive Category Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {serviceCategories.map((cat) => {
                const active = selectedCategory === cat;
                const count =
                  cat === "All Services"
                    ? allServices.length
                    : allServices.filter((s) => s.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-[13px] font-medium transition-all duration-200 cursor-pointer ${
                      active
                        ? "bg-blue-600 text-white shadow-sm shadow-blue-200"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900"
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

          {/* Balanced 3-Column Card Grid */}
          <div
            className={`grid gap-5 ${
              filteredServices.length === 2
                ? "grid-cols-1 sm:grid-cols-2"
                : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {filteredServices.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.path}
                  to={service.path}
                  className="group relative overflow-hidden h-full flex flex-col justify-between p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 hover:shadow-[0_18px_40px_-18px_rgba(37,99,235,0.22)] hover:-translate-y-1 transition-all duration-200"
                >
                  {/* Animated top accent line */}
                  <span
                    className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] bg-blue-600 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                    aria-hidden="true"
                  />

                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-md group-hover:shadow-blue-200 flex items-center justify-center transition-all duration-200">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-700 transition-colors">
                        {service.num}
                      </span>
                    </div>

                    <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-600/80 mb-1">
                      {service.category}
                    </p>
                    <h3 className="text-lg font-bold text-slate-950 group-hover:text-blue-700 transition-colors leading-snug">
                      {service.name}
                    </h3>
                    <p className="mt-2 text-[13.5px] text-slate-600 leading-relaxed">
                      {service.desc}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-[#F8FAFC] border border-slate-200/80 text-slate-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-slate-800 group-hover:text-blue-700 transition-colors">
                    <span>Explore Service</span>
                    <span className="w-7 h-7 rounded-lg bg-slate-100 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-colors">
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </Link>
              );
            })}

            {/* Balanced 2-Column Highlight Card on All view */}
            {selectedCategory === "All Services" && (
              <div className="sm:col-span-2 lg:col-span-2 relative overflow-hidden rounded-2xl p-7 sm:p-8 bg-gradient-to-br from-blue-600 via-blue-700 to-slate-900 text-white flex flex-col justify-between shadow-lg shadow-blue-200/50">
                <div
                  className="pointer-events-none absolute -top-16 -right-16 w-56 h-56 rounded-full bg-white/10 blur-2xl"
                  aria-hidden="true"
                />
                <div className="relative max-w-lg">
                  <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center mb-4">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <h3
                    className="text-2xl sm:text-3xl font-bold leading-snug"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    Need a combination of services?
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] text-blue-100 leading-relaxed">
                    Most products blend web, mobile, UI/UX, and cloud together.
                    Tell us your goals and we&apos;ll prepare a unified plan and
                    estimate within 24 hours.
                  </p>
                </div>

                <div className="relative mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    to="/request-quote"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-blue-700 bg-white hover:bg-blue-50 shadow-sm transition-colors"
                  >
                    Get a Free Quote
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-white/10 border border-white/20 hover:bg-white/20 transition-colors"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. Our Delivery Process (4-Step Connected Timeline) */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              Our Delivery Process
            </span>
            <h2
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-[-0.02em]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              How we deliver every project
            </h2>
          </div>

          <div className="relative">
            <div
              className="hidden lg:block absolute top-5 left-[12.5%] right-[12.5%] h-[3px] rounded-full bg-gradient-to-r from-blue-600 via-blue-400 to-sky-300 z-0"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">
              {deliverySteps.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.num} className="group flex flex-col">
                    <div className="hidden lg:flex items-center justify-center mb-5">
                      <div className="w-10 h-10 rounded-full bg-white border-2 border-blue-600 text-blue-700 group-hover:bg-blue-600 group-hover:text-white group-hover:scale-110 flex items-center justify-center text-xs font-extrabold shadow-sm transition-all duration-200">
                        {step.num}
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col justify-between rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 hover:shadow-[0_14px_32px_-16px_rgba(37,99,235,0.2)] hover:-translate-y-0.5 p-5 transition-all duration-200">
                      <div>
                        <div className="flex items-center justify-between mb-3.5">
                          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-colors">
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="lg:hidden text-[11px] font-bold px-2 py-0.5 rounded-md bg-blue-600 text-white">
                            {step.num}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-slate-950">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 text-[13px] text-slate-600 leading-relaxed">
                          {step.desc}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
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

      {/* 5. Technology Stack We Use — sleek categorized monogram cards */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                Technology Stack
              </span>
              <h2
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Modern tools behind every build
              </h2>
              <p className="mt-2 text-sm sm:text-[15px] text-slate-600">
                Proven, well-supported frameworks chosen for speed, security,
                and easy long-term maintenance.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {techGroups.map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.title}
                  className="group/card relative overflow-hidden rounded-2xl bg-[#F8FAFC] hover:bg-white border border-slate-200/90 hover:border-blue-300 hover:shadow-[0_14px_32px_-16px_rgba(37,99,235,0.18)] p-5 transition-all duration-200"
                >
                  <span
                    className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] bg-blue-600 scale-x-0 group-hover/card:scale-x-100 origin-left transition-transform duration-300"
                    aria-hidden="true"
                  />

                  <div className="flex items-center gap-3 mb-4 pb-3.5 border-b border-slate-200/70">
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 text-blue-600 group-hover/card:bg-blue-600 group-hover/card:text-white group-hover/card:border-blue-600 flex items-center justify-center shrink-0 transition-colors">
                      <Icon className="w-[18px] h-[18px]" />
                    </div>
                    <div>
                      <h3 className="text-[15px] font-bold text-slate-950 leading-tight">
                        {group.title}
                      </h3>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {group.items.map((tech) => (
                      <div
                        key={tech.name}
                        className={`flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white border border-slate-200/80 text-slate-700 transition-all duration-150 ${tech.hover}`}
                      >
                        <span className="w-6 h-6 rounded-md bg-slate-100 text-[10px] font-extrabold text-slate-600 flex items-center justify-center shrink-0">
                          {tech.abbr}
                        </span>
                        <span className="text-xs font-semibold truncate">
                          {tech.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Engagement Models — executive 3-card comparison */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              Engagement Models
            </span>
            <h2
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-[-0.02em]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              How you can work with us
            </h2>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-600">
              Flexible collaboration setups built for MVPs, growing product
              teams, and long-term maintenance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {engagementModels.map((model) => {
              const Icon = model.icon;
              return (
                <div
                  key={model.title}
                  className={`group relative overflow-hidden rounded-2xl p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 ${
                    model.featured
                      ? "bg-gradient-to-br from-blue-600 via-blue-700 to-slate-900 text-white shadow-[0_22px_48px_-18px_rgba(37,99,235,0.48)]"
                      : "bg-white border border-slate-200/90 hover:border-blue-300 hover:shadow-[0_16px_36px_-18px_rgba(37,99,235,0.2)]"
                  }`}
                >
                  {/* Top Accent Line / Ambient Glow */}
                  {model.featured ? (
                    <div
                      className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-white/10 blur-2xl"
                      aria-hidden="true"
                    />
                  ) : (
                    <span
                      className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] bg-blue-600 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                      aria-hidden="true"
                    />
                  )}

                  <div className="relative">
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                          model.featured
                            ? "bg-white/15 border border-white/25 text-white"
                            : "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                          model.featured
                            ? "bg-white/15 border border-white/25 text-blue-50"
                            : "bg-slate-100 border border-slate-200/80 text-slate-600"
                        }`}
                      >
                        {model.badge || model.timeline}
                      </span>
                    </div>

                    <h3
                      className={`text-xl font-bold ${
                        model.featured ? "text-white" : "text-slate-950"
                      }`}
                    >
                      {model.title}
                    </h3>
                    <p
                      className={`text-[13px] mt-1 ${
                        model.featured ? "text-blue-100" : "text-slate-500"
                      }`}
                    >
                      {model.subtitle}
                    </p>

                    <div
                      className={`mt-4 mb-4 pb-3 border-b flex items-center justify-between text-xs font-semibold ${
                        model.featured
                          ? "border-white/15 text-blue-100"
                          : "border-slate-100 text-slate-500"
                      }`}
                    >
                      <span>Typical format</span>
                      <span className={model.featured ? "text-white" : "text-slate-900"}>
                        {model.timeline}
                      </span>
                    </div>

                    <ul className="space-y-2.5">
                      {model.points.map((pt) => (
                        <li
                          key={pt}
                          className={`flex items-start gap-2.5 text-[13.5px] ${
                            model.featured ? "text-blue-50" : "text-slate-700"
                          }`}
                        >
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              model.featured ? "text-sky-300" : "text-blue-600"
                            }`}
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={model.link}
                    className={`relative mt-6 inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl text-sm font-semibold transition-colors ${
                      model.featured
                        ? "bg-white text-blue-700 hover:bg-blue-50 shadow-sm"
                        : "bg-blue-600 text-white hover:bg-blue-700 shadow-sm shadow-blue-200/70"
                    }`}
                  >
                    {model.cta}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Mini FAQ Accordion — crisp 2-column split */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Intro + Help Card */}
            <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
              <div>
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                  FAQs
                </span>
                <h2
                  className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-[-0.02em] leading-tight"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Common questions about our services
                </h2>
                <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                  Straight answers on timelines, code ownership, progress
                  tracking, and post-launch support.
                </p>
              </div>

              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 p-5">
                <p className="text-sm font-bold text-slate-950">
                  Still have a specific question?
                </p>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Send us a quick message — our engineering team usually replies
                  within 24 hours.
                </p>
                <Link
                  to="/contact"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors group"
                >
                  Ask our team directly
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Right Numbered Accordion List */}
            <div className="lg:col-span-7 space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                      isOpen
                        ? "bg-white border-blue-300 shadow-[0_12px_28px_-16px_rgba(37,99,235,0.2)]"
                        : "bg-[#F8FAFC] border-slate-200/85 hover:bg-white hover:border-slate-300"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`w-8 h-8 rounded-lg text-xs font-extrabold flex items-center justify-center shrink-0 transition-colors ${
                            isOpen
                              ? "bg-blue-600 text-white"
                              : "bg-white border border-slate-200 text-slate-500"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span className="text-sm sm:text-[15px] font-bold text-slate-900 leading-snug">
                          {faq.q}
                        </span>
                      </div>
                      <span
                        className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? "bg-blue-50 text-blue-600"
                            : "bg-white border border-slate-200/80 text-slate-500"
                        }`}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pl-[66px] text-sm text-slate-600 leading-relaxed">
                        {faq.a}
                      </div>
                    )}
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
                Not sure which service fits your project?
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                Talk to our tech team and get a custom roadmap for free — we
                reply within 24 hours.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/request-quote"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors"
              >
                Request a Free Quote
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

export default OurServices;
