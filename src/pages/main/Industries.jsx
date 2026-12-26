import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  Landmark,
  HeartPulse,
  ShoppingBag,
  GraduationCap,
  Truck,
  Building,
  Rocket,
  Factory,
  Layers,
  ShieldCheck,
  Zap,
  TrendingUp,
  Sparkles,
} from "lucide-react";
import heroBg from "../../assets/about-hero-bg.jpg";
import finpulseImg from "../../assets/project-finpulse.jpg";
import kartnestImg from "../../assets/project-kartnest.jpg";
import medisyncImg from "../../assets/project-medisync.jpg";

/* -------------------------------------------------------------------------- */
/*                              INDUSTRIES DATA                               */
/* -------------------------------------------------------------------------- */

const industriesList = [
  {
    num: "01",
    name: "FinTech & Banking",
    desc: "Secure payment flows, digital wallets, reconciliation portals, and real-time financial dashboards.",
    tags: ["Payment APIs", "KYC Ready", "Analytics"],
    icon: Landmark,
    link: "/services/software-development",
  },
  {
    num: "02",
    name: "Healthcare & HealthTech",
    desc: "Appointment booking, patient record systems, clinic portals, and encrypted video consultations.",
    tags: ["HIPAA-Ready", "Telehealth", "Scheduling"],
    icon: HeartPulse,
    link: "/services/web-development",
  },
  {
    num: "03",
    name: "E-commerce & Retail",
    desc: "Fast online storefronts, multi-vendor marketplaces, inventory sync, and smooth UPI/card checkout.",
    tags: ["Multi-Vendor", "Fast Checkout", "Inventory"],
    icon: ShoppingBag,
    link: "/services/ecommerce-development",
  },
  {
    num: "04",
    name: "EdTech & E-Learning",
    desc: "LMS platforms, live class apps, quiz engines, progress tracking, and student dashboards.",
    tags: ["LMS Portals", "Live Classes", "Mobile Apps"],
    icon: GraduationCap,
    link: "/services/mobile-app-development",
  },
  {
    num: "05",
    name: "Logistics & Supply Chain",
    desc: "Real-time fleet tracking, dispatch automation, warehouse tools, and custom route dashboards.",
    tags: ["Live Tracking", "Fleet CRM", "Alerts"],
    icon: Truck,
    link: "/services/crm-erp-development",
  },
  {
    num: "06",
    name: "Real Estate & PropTech",
    desc: "Property listing portals, agent CRMs, inquiry tracking, and rich visual browsing experiences.",
    tags: ["Listings", "Lead CRM", "Map Search"],
    icon: Building,
    link: "/services/web-development",
  },
  {
    num: "07",
    name: "Startups & SaaS",
    desc: "Rapid MVP development, multi-tenant cloud architectures, billing integration, and AI features.",
    tags: ["MVP Launch", "Cloud Scale", "AI Ready"],
    icon: Rocket,
    link: "/services/cloud-computing",
  },
  {
    num: "08",
    name: "Manufacturing & Enterprise",
    desc: "Workflow automation, custom ERP modules, vendor tracking, and executive reporting suites.",
    tags: ["Custom ERP", "Automation", "Reporting"],
    icon: Factory,
    link: "/services/crm-erp-development",
  },
];

const spotlights = [
  {
    badge: "FinTech Spotlight",
    title: "Modernizing Financial Operations & Reconciliation",
    image: finpulseImg,
    alt: "FinPulse fintech analytics dashboard on a silver laptop",
    reverse: false,
    points: [
      {
        label: "Problem",
        text: "Daily merchant transactions were reconciled manually across fragmented spreadsheets.",
      },
      {
        label: "Solution",
        text: "Built a unified MERN dashboard with automated validation, role-based access, and instant exports.",
      },
      {
        label: "Impact",
        text: "Cut reconciliation time by 64% while processing 12,000+ daily records cleanly.",
      },
    ],
    ctaLink: "/case-studies",
    ctaLabel: "See Related Case Study",
  },
  {
    badge: "Healthcare Spotlight",
    title: "Streamlining Clinic Bookings & Telehealth",
    image: medisyncImg,
    alt: "MediSync telehealth booking interface on a sleek tablet",
    reverse: true,
    points: [
      {
        label: "Problem",
        text: "Clinics struggled with phone-only booking, missed appointments, and scattered patient notes.",
      },
      {
        label: "Solution",
        text: "Shipped a tablet & web scheduling suite with SMS reminders, history logs, and video consults.",
      },
      {
        label: "Impact",
        text: "Now used daily across 180+ clinics with significantly fewer missed appointments.",
      },
    ],
    ctaLink: "/case-studies",
    ctaLabel: "See Related Case Study",
  },
];

const trustPillars = [
  {
    num: "01",
    icon: Layers,
    title: "Domain-Specific Architecture",
    desc: "We design data models and user flows around the way your specific sector operates.",
    highlight: "Tailored workflows",
  },
  {
    num: "02",
    icon: ShieldCheck,
    title: "Security & Compliance First",
    desc: "Protected authentication, role permissions, and careful handling of sensitive data.",
    highlight: "Built-in safeguards",
  },
  {
    num: "03",
    icon: Zap,
    title: "Fast Time-to-Market",
    desc: "Proven full-stack foundations help us move from discovery to live launch quickly.",
    highlight: "Faster MVP cycles",
  },
  {
    num: "04",
    icon: TrendingUp,
    title: "Scalable for Growth",
    desc: "Clean code and cloud-ready setups built to handle rising traffic and new features.",
    highlight: "Cloud-ready scale",
  },
];

const caseStudies = [
  {
    id: "finpulse",
    tag: "FinTech",
    title: "FinPulse Reconciliation Portal",
    result: "64% faster daily reconciliation",
    image: finpulseImg,
    alt: "FinPulse analytics dashboard",
    link: "/case-studies",
  },
  {
    id: "kartnest",
    tag: "E-commerce",
    title: "KartNest Mobile Storefront",
    result: "42% lift in mobile checkout",
    image: kartnestImg,
    alt: "KartNest e-commerce mobile app",
    link: "/case-studies",
  },
  {
    id: "medisync",
    tag: "Healthcare",
    title: "MediSync Telehealth Suite",
    result: "Active across 180+ clinics",
    image: medisyncImg,
    alt: "MediSync telehealth scheduling tablet",
    link: "/case-studies",
  },
];

/* -------------------------------------------------------------------------- */
/*                            INDUSTRIES COMPONENT                            */
/* -------------------------------------------------------------------------- */

const Industries = () => {
  return (
    <div className="w-full bg-white text-slate-900">
      {/* 1. Page Hero Banner — 380px centered banner matching About & Services */}
      <section className="relative overflow-hidden border-b border-slate-200/80 min-h-[300px] sm:min-h-[340px] lg:h-[380px] flex items-center justify-center">
        <img
          src={heroBg}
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
              <span className="text-slate-900 font-semibold">
                Industries We Serve
              </span>
            </nav>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50/95 backdrop-blur-sm border border-blue-200/80 text-blue-700 text-[10px] font-semibold uppercase tracking-[0.08em]">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              Domain Expertise
            </span>
          </div>

          <h1
            className="text-2xl sm:text-4xl lg:text-[44px] font-bold text-slate-950 tracking-[-0.02em] leading-[1.15]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Tailored Technology Solutions Across{" "}
            <span className="relative inline-block text-blue-700">
              Key Industries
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
            .
          </h1>

          <p className="mt-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed max-w-2xl mx-auto">
            We understand the unique workflows of different business sectors and
            craft custom web, mobile, cloud, and AI software around them.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {[
              "8+ Core Industries",
              "50+ Custom Solutions",
              "99% Client Retention",
            ].map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 backdrop-blur-md border border-slate-200/80 text-[11px] font-semibold text-slate-800 shadow-xs"
              >
                <CheckCircle2 className="w-3 h-3 text-blue-600" />
                {pill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Core Industries Grid (8 Industries + 1 Balanced CTA Card = 3x3) */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                Sectors We Serve
              </span>
              <h2
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Built for real sector workflows
              </h2>
            </div>

            <Link
              to="/services"
              className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-blue-700 bg-blue-50/70 border border-blue-100 hover:bg-blue-100/70 transition-colors shrink-0"
            >
              Browse Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {industriesList.map((ind) => {
              const Icon = ind.icon;
              return (
                <Link
                  key={ind.name}
                  to={ind.link}
                  className="group relative overflow-hidden h-full flex flex-col justify-between p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 hover:shadow-[0_18px_40px_-18px_rgba(37,99,235,0.22)] hover:-translate-y-1 transition-all duration-200"
                >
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
                        {ind.num}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-950 group-hover:text-blue-700 transition-colors">
                      {ind.name}
                    </h3>
                    <p className="mt-2 text-[13.5px] text-slate-600 leading-relaxed">
                      {ind.desc}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {ind.tags.map((tag) => (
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
                    <span>View Solutions</span>
                    <span className="w-7 h-7 rounded-lg bg-slate-100 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-colors">
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </Link>
              );
            })}

            {/* Balanced 9th Slot CTA Card */}
            <div className="sm:col-span-2 lg:col-span-1 relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-blue-600 via-blue-700 to-slate-900 text-white flex flex-col justify-between shadow-lg shadow-blue-200/50">
              <div
                className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-white/10 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative">
                <div className="w-11 h-11 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center mb-4">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <h3
                  className="text-xl font-bold leading-snug"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Working in a niche industry?
                </h3>
                <p className="mt-2 text-[13.5px] text-blue-100 leading-relaxed">
                  We adapt quickly to unique business rules, compliance needs,
                  and internal workflows.
                </p>
              </div>
              <Link
                to="/request-quote"
                className="relative mt-6 inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl text-sm font-semibold text-blue-700 bg-white hover:bg-blue-50 transition-colors"
              >
                Discuss Your Project
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Deep-Dive Spotlight Section (Alternating Split Rows) */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 lg:space-y-16">
          {spotlights.map((item) => (
            <div
              key={item.badge}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Image Side */}
              <div
                className={`lg:col-span-6 relative ${
                  item.reverse ? "lg:order-2" : ""
                }`}
              >
                <div
                  className="pointer-events-none hidden sm:block absolute -top-2.5 -left-2.5 w-14 h-14 border-t-[3px] border-l-[3px] border-blue-600 rounded-tl-2xl z-0"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none hidden sm:block absolute -bottom-2.5 -right-2.5 w-14 h-14 border-b-[3px] border-r-[3px] border-blue-600 rounded-br-2xl z-0"
                  aria-hidden="true"
                />
                <div className="relative z-10 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/90 shadow-[0_18px_44px_-20px_rgba(15,23,42,0.16)]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full aspect-[16/10] object-cover object-center block"
                  />
                </div>
              </div>

              {/* Text Side */}
              <div
                className={`lg:col-span-6 space-y-4 ${
                  item.reverse ? "lg:order-1" : ""
                }`}
              >
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                  {item.badge}
                </span>

                <h2
                  className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em] leading-tight"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {item.title}
                </h2>

                <div className="space-y-3 pt-1">
                  {item.points.map((pt) => (
                    <div
                      key={pt.label}
                      className="flex items-start gap-3 rounded-xl bg-white border border-slate-200/85 p-3.5"
                    >
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 shrink-0 mt-0.5">
                        {pt.label}
                      </span>
                      <p className="text-[13.5px] text-slate-600 leading-relaxed">
                        {pt.text}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-1">
                  <Link
                    to={item.ctaLink}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors group"
                  >
                    {item.ctaLabel}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Why Industry Experience Matters */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-9">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-2.5">
                Why Experience Matters
              </span>
              <h2
                className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-slate-950 tracking-[-0.02em] leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Industry-ready from day one
              </h2>
              <p className="mt-2 text-sm sm:text-[14.5px] text-slate-600 leading-relaxed">
                Practical domain patterns that reduce risk, shorten build cycles, and keep your product ready for scale.
              </p>
            </div>

            <div className="self-start lg:self-auto inline-flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200/90 text-xs font-semibold text-slate-700 shrink-0">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                8+ Core Sectors
              </span>
              <span className="hidden sm:inline text-slate-300">|</span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                50+ Custom Builds
              </span>
              <span className="hidden sm:inline text-slate-300">|</span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                99% Retention
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {trustPillars.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.num}
                  className="group relative rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_14px_32px_-18px_rgba(37,99,235,0.22)] flex flex-col justify-between"
                >
                  {/* Animated top accent line */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                  />

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100/90 text-blue-600 flex items-center justify-center transition-all duration-200 group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white group-hover:shadow-[0_8px_18px_-6px_rgba(37,99,235,0.45)]">
                        <Icon className="w-[18px] h-[18px]" />
                      </div>
                      <span
                        className="text-sm font-bold text-slate-300 group-hover:text-blue-200 transition-colors tabular-nums"
                        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                      >
                        {item.num}
                      </span>
                    </div>

                    <h3 className="text-[15.5px] font-bold text-slate-950 leading-snug group-hover:text-blue-700 transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center gap-1.5 text-[12px] font-semibold text-slate-700 group-hover:text-blue-700 transition-colors">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>{item.highlight}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Related Case Studies Preview */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-2.5">
                Case Studies
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Real results across industries
              </h2>
            </div>

            <Link
              to="/case-studies"
              className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-blue-700 bg-white border border-slate-200 hover:border-blue-200 hover:bg-blue-50/60 transition-colors shrink-0"
            >
              View All Case Studies
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {caseStudies.map((cs) => (
              <Link
                key={cs.id}
                to={cs.link}
                className="group rounded-2xl bg-white border border-slate-200/90 overflow-hidden hover:border-blue-300 hover:shadow-[0_16px_36px_-18px_rgba(37,99,235,0.2)] hover:-translate-y-1 transition-all duration-200 flex flex-col"
              >
                <div className="relative overflow-hidden bg-slate-100 border-b border-slate-100">
                  <img
                    src={cs.image}
                    alt={cs.alt}
                    className="w-full aspect-[16/10] object-cover object-center block group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/92 backdrop-blur-md text-slate-800 border border-white/80 shadow-xs">
                    {cs.tag}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-slate-950 group-hover:text-blue-700 transition-colors">
                      {cs.title}
                    </h3>
                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {cs.result}
                    </p>
                  </div>
                  <span className="mt-4 pt-3 border-t border-slate-100 inline-flex items-center justify-between text-sm font-semibold text-slate-800 group-hover:text-blue-700 transition-colors">
                    Read Case Study
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Bottom Call-to-Action Banner */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-slate-900 px-6 py-12 sm:px-12 sm:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <h2
                className="text-2xl sm:text-3xl font-bold tracking-tight text-white"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Don&apos;t see your industry listed here?
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                We build custom digital solutions tailored to your exact
                business model — reply within 24 hours.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/request-quote"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors"
              >
                Discuss Your Project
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

export default Industries;
