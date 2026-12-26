import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  ArrowRight,
  ChevronRight,
  ChevronDown,
  Search,
  X,
  HelpCircle,
  MessageSquare,
  Layers,
  BookOpen,
  FileText,
  RotateCcw,
  ChevronsDownUp,
} from "lucide-react";

import heroBg from "../../assets/about-hero-bg.jpg";

/* -------------------------------------------------------------------------- */
/*                                 STATIC DATA                                */
/* -------------------------------------------------------------------------- */

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const faqCategories = [
  "All",
  "General",
  "Services & Tech",
  "Pricing & Billing",
  "Project Timeline",
  "Support & Security",
];

const fallbackFaqs = [
  // General
  {
    _id: "faq-1",
    category: "General",
    question: "Which industries does Sernite Technology Services work with?",
    answer:
      "We partner with startups, SMEs, and growing enterprises across FinTech, Healthcare, E-commerce & Retail, EdTech, Logistics, Real Estate, SaaS, and Manufacturing.",
    link: { label: "Explore Industries", to: "/industries" },
  },
  {
    _id: "faq-2",
    category: "General",
    question: "Do you offer a free initial consultation?",
    answer:
      "Yes. Your first discovery call is completely free and carries zero obligation. We review your idea, highlight practical tech options, and outline a realistic milestone plan.",
    link: { label: "Book via Contact Us", to: "/contact" },
  },
  {
    _id: "faq-3",
    category: "General",
    question: "Do you work with international clients and remote teams?",
    answer:
      "Absolutely. We work smoothly with founders across India, Europe, the Middle East, and North America using clear async updates, shared trackers, and overlapping stand-up hours.",
  },

  // Services & Tech
  {
    _id: "faq-4",
    category: "Services & Tech",
    question: "What technology stacks do you specialize in?",
    answer:
      "Our core stack spans React.js, Next.js, Tailwind CSS, Node.js, Express.js, MongoDB, PostgreSQL, Flutter, React Native, Kotlin, Swift, Python/FastAPI, OpenAI/LangChain RAG, Docker, and AWS.",
    link: { label: "View All 10 Services", to: "/services" },
  },
  {
    _id: "faq-5",
    category: "Services & Tech",
    question: "Can you upgrade or redesign our existing website or app?",
    answer:
      "Yes. We start with a focused audit of speed, UX clarity, and technical debt, then modernize incrementally — improving performance and mobile polish without breaking live users.",
  },
  {
    _id: "faq-6",
    category: "Services & Tech",
    question: "Can you integrate payment gateways, CRMs, and third-party APIs?",
    answer:
      "Yes, we routinely connect Razorpay, Stripe, UPI checkout, WhatsApp Business APIs, HubSpot, Zoho, Shiprocket, and custom internal ERPs with clean webhook validation.",
  },

  // Pricing & Billing
  {
    _id: "faq-7",
    category: "Pricing & Billing",
    question: "How is project cost decided?",
    answer:
      "Pricing depends on scope, number of screens/modules, third-party integrations, and target deadline. We break every estimate down clearly by milestone so you know exactly what you're paying for.",
    bullets: [
      "Fixed-Price: Best for well-defined websites, MVPs, and redesigns.",
      "Dedicated Team: Ideal for ongoing products with evolving roadmaps.",
      "Maintenance Retainer: Predictable monthly care after launch.",
    ],
    link: { label: "Request a Quote", to: "/request-quote" },
  },
  {
    _id: "faq-8",
    category: "Pricing & Billing",
    question: "What do payment milestones typically look like?",
    answer:
      "For fixed-scope projects, we typically structure payments across transparent milestones — an upfront kickoff share, midpoint working demo approval, and final balance right before live deployment.",
  },
  {
    _id: "faq-9",
    category: "Pricing & Billing",
    question: "Are there any hidden licensing or per-seat charges?",
    answer:
      "No. Everything we custom-build carries zero Sernite per-user fees. You only pay directly for your own hosting, domain, or third-party API services (like AWS, SMS, or payment gateways).",
  },

  // Project Timeline
  {
    _id: "faq-10",
    category: "Project Timeline",
    question: "How long does a standard website or mobile app take to build?",
    answer:
      "Most corporate and marketing websites launch in 3–5 weeks. Full-stack web portals, custom CRMs, or mobile apps typically take 6–10 weeks depending on integrations and complexity.",
  },
  {
    _id: "faq-11",
    category: "Project Timeline",
    question: "How will we track progress and share feedback during the build?",
    answer:
      "You get a single point of contact, weekly live staging demos, and a shared milestone checklist — so you always see working software early instead of waiting until launch day.",
  },
  {
    _id: "faq-12",
    category: "Project Timeline",
    question: "Can we launch an MVP first and add more features later?",
    answer:
      "Yes — we strongly encourage it. Building a focused Phase 1 lets you test with real customers sooner while our modular architecture keeps Phase 2 additions smooth and affordable.",
  },

  // Support & Security
  {
    _id: "faq-13",
    category: "Support & Security",
    question: "Do we receive 100% source code ownership after launch?",
    answer:
      "Always. Once the project closes, the complete Git repository, Figma design files, documentation, and cloud deployment credentials belong entirely to your company.",
  },
  {
    _id: "faq-14",
    category: "Support & Security",
    question: "Are you willing to sign an NDA before we share our idea?",
    answer:
      "Yes. Everything shared during calls or forms stays strictly confidential, and we happily sign a mutual Non-Disclosure Agreement before deep product or technical reviews.",
  },
  {
    _id: "faq-15",
    category: "Support & Security",
    question: "Do you provide post-launch maintenance and bug-fix support?",
    answer:
      "Yes. Every build includes a post-launch stabilization window, and we offer flexible monthly support plans covering security patches, OS updates, monitoring, and new feature enhancements.",
  },
];

const quickNavTiles = [
  {
    title: "Explore Our Services",
    desc: "Web, Mobile, AI & Cloud solutions built for modern businesses.",
    to: "/services",
    cta: "View Services",
    icon: Layers,
  },
  {
    title: "View Case Studies",
    desc: "See how we broke down real bottlenecks and delivered measurable results.",
    to: "/case-studies",
    cta: "Read Stories",
    icon: FileText,
  },
  {
    title: "Read Our Blog",
    desc: "Practical engineering guides, architecture notes, and tech insights.",
    to: "/blogs",
    cta: "Browse Articles",
    icon: BookOpen,
  },
];

/* -------------------------------------------------------------------------- */
/*                               FAQS COMPONENT                               */
/* -------------------------------------------------------------------------- */

const Faqs = () => {
  const [faqs, setFaqs] = useState(fallbackFaqs);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [openIds, setOpenIds] = useState(["faq-1"]);

  // Optional live sync from MongoDB FAQs collection when backend is up
  useEffect(() => {
    let ignore = false;
    axios
      .get(`${API_BASE_URL}/faqs`)
      .then((res) => {
        const list = Array.isArray(res.data)
          ? res.data
          : Array.isArray(res.data?.faqs)
            ? res.data.faqs
            : [];
        if (!ignore && list.length > 0) {
          const normalized = list
            .map((f, idx) => ({
              _id: f._id || `faq-${idx}`,
              category: f.category || "General",
              question: f.question || "",
              answer: f.answer || "",
              bullets: Array.isArray(f.bullets) ? f.bullets : null,
              link: f.link || null,
              order: typeof f.order === "number" ? f.order : idx,
            }))
            .sort((a, b) => a.order - b.order);
          setFaqs(normalized);
          if (normalized[0]) setOpenIds([normalized[0]._id]);
        }
      })
      .catch(() => {
        // Keep comprehensive curated FAQs when backend isn't running
      });
    return () => {
      ignore = true;
    };
  }, []);

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return faqs.filter((item) => {
      const catMatch =
        activeCategory === "All" ||
        item.category.toLowerCase() === activeCategory.toLowerCase();
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.bullets || []).some((b) => b.toLowerCase().includes(q))
      );
    });
  }, [faqs, activeCategory, searchQuery]);

  const toggleFaq = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allExpanded =
    filteredFaqs.length > 0 &&
    filteredFaqs.every((f) => openIds.includes(f._id));

  const handleToggleAll = () => {
    if (allExpanded) {
      setOpenIds([]);
    } else {
      setOpenIds(filteredFaqs.map((f) => f._id));
    }
  };

  const resetFilters = () => {
    setActiveCategory("All");
    setSearchQuery("");
  };

  return (
    <div className="w-full bg-white text-slate-900">
      {/* 1. Centered 380px Hero Banner + Instant Search Bar */}
      <section className="relative overflow-hidden border-b border-slate-200/80 min-h-[340px] sm:min-h-[360px] lg:min-h-[390px] flex items-center justify-center">
        <img
          src={heroBg}
          alt="Sernite bright architectural office"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/76 via-white/72 to-[#F8FAFC]/95"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_72%_at_50%_50%,rgba(255,255,255,0.94)_0%,rgba(255,255,255,0.54)_64%,rgba(255,255,255,0)_100%)]"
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

        <div className="relative z-10 w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-3.5">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/80 text-[11px] font-medium text-slate-600 shadow-xs"
            >
              <Link to="/" className="hover:text-blue-700 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3 h-3 text-slate-400" />
              <span className="text-slate-900 font-semibold">FAQs</span>
            </nav>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50/95 backdrop-blur-sm border border-blue-200/80 text-blue-700 text-[10px] font-semibold uppercase tracking-[0.08em]">
              <HelpCircle className="w-3 h-3 text-blue-600" />
              Help Center
            </span>
          </div>

          <h1
            className="text-2xl sm:text-4xl lg:text-[44px] font-bold text-slate-950 tracking-[-0.02em] leading-[1.15]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Got Questions?{" "}
            <span className="relative inline-block text-blue-700">
              We&apos;ve Got Answers.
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

          <p className="mt-3.5 max-w-xl mx-auto text-sm sm:text-[15px] text-slate-700 leading-relaxed">
            Clear answers on our services, project timelines, pricing, NDA
            confidentiality, and post-launch support.
          </p>

          {/* Prominent Rounded Instant Search Bar */}
          <div className="mt-6 max-w-xl mx-auto relative">
            <Search className="w-4 h-4 text-blue-600 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search your question... e.g. pricing, timeline, NDA"
              aria-label="Search frequently asked questions"
              className="w-full rounded-2xl bg-white border border-slate-200/90 pl-11 pr-10 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-[0_14px_34px_-18px_rgba(15,23,42,0.22)] focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/12 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-slate-100 text-slate-500 hover:text-slate-900 flex items-center justify-center cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 2. Category Filter Pills + 3. Main Accordion Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {faqCategories.map((cat) => {
              const active = activeCategory === cat;
              const count =
                cat === "All"
                  ? faqs.length
                  : faqs.filter((f) => f.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                    active
                      ? "bg-blue-600 text-white border-blue-600 shadow-[0_6px_14px_-6px_rgba(37,99,235,0.65)]"
                      : "bg-[#F8FAFC] text-slate-700 border-slate-200/90 hover:border-blue-300 hover:text-blue-700"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] font-bold px-1.5 rounded-full ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-slate-200/70 text-slate-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Count + Expand/Collapse Control */}
          <div className="flex items-center justify-between gap-3 mb-4 px-1">
            <p className="text-xs font-semibold text-slate-500">
              Showing{" "}
              <strong className="text-slate-900">{filteredFaqs.length}</strong>{" "}
              {filteredFaqs.length === 1 ? "question" : "questions"}
            </p>
            {filteredFaqs.length > 0 && (
              <button
                type="button"
                onClick={handleToggleAll}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-800 cursor-pointer"
              >
                <ChevronsDownUp className="w-3.5 h-3.5" />
                {allExpanded ? "Collapse All" : "Expand All"}
              </button>
            )}
          </div>

          {/* Accordion List */}
          {filteredFaqs.length > 0 ? (
            <div className="space-y-3">
              {filteredFaqs.map((faq, idx) => {
                const isOpen = openIds.includes(faq._id);
                return (
                  <div
                    key={faq._id}
                    className={`rounded-2xl bg-white border overflow-hidden transition-all duration-200 ${
                      isOpen
                        ? "border-blue-200 border-l-[3px] border-l-blue-600 shadow-[0_14px_30px_-20px_rgba(37,99,235,0.28)]"
                        : "border-slate-200/90 hover:border-slate-300"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(faq._id)}
                      aria-expanded={isOpen}
                      className="w-full flex items-start justify-between gap-4 px-5 sm:px-6 py-4.5 text-left cursor-pointer"
                    >
                      <div className="flex items-start gap-3.5 min-w-0">
                        <span
                          className={`text-[11px] font-bold shrink-0 w-7 h-7 rounded-lg flex items-center justify-center mt-0.5 transition-colors tabular-nums ${
                            isOpen
                              ? "bg-blue-600 text-white"
                              : "bg-[#F8FAFC] border border-slate-200/80 text-slate-500"
                          }`}
                        >
                          {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                        </span>
                        <div className="min-w-0">
                          <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-blue-600 mb-0.5">
                            {faq.category}
                          </span>
                          <p className="text-[15px] sm:text-[15.5px] font-bold text-slate-950 leading-snug">
                            {faq.question}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1 transition-colors ${
                          isOpen
                            ? "bg-blue-50 text-blue-600"
                            : "bg-[#F8FAFC] text-slate-500"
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
                      <div className="px-5 sm:px-6 pb-5 pt-0 pl-[62px] sm:pl-[66px] space-y-3">
                        <p className="text-[14px] text-slate-600 leading-relaxed">
                          {faq.answer}
                        </p>

                        {faq.bullets && (
                          <ul className="space-y-1.5">
                            {faq.bullets.map((b) => (
                              <li
                                key={b}
                                className="flex items-start gap-2.5 text-[13.5px] text-slate-700"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-2" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {faq.link && (
                          <Link
                            to={faq.link.to}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-800 pt-1 group"
                          >
                            {faq.link.label}
                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 py-14 px-6 text-center">
              <p className="text-base font-bold text-slate-900">
                No questions matched &ldquo;{searchQuery || activeCategory}&rdquo;
              </p>
              <p className="text-sm text-slate-600 mt-1">
                Try another keyword or ask our team directly.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:border-blue-200 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset Filters
                </button>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700"
                >
                  Ask Support
                </Link>
              </div>
            </div>
          )}

          {/* 4. "Still Have Questions?" Support Card */}
          <div className="mt-10 rounded-2xl bg-gradient-to-r from-[#F8FAFC] via-white to-blue-50/55 border border-slate-200/90 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-xs">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-bold text-slate-950">
                  Couldn&apos;t find what you&apos;re looking for?
                </h2>
                <p className="text-xs sm:text-[13.5px] text-slate-600 mt-0.5">
                  Our team typically replies within 24 hours.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors"
              >
                Contact Support
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/request-quote"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:border-blue-200 hover:text-blue-700 transition-colors"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Quick Navigation Tiles (3 Compact Cards) */}
      <section className="py-12 sm:py-14 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {quickNavTiles.map((tile) => {
              const Icon = tile.icon;
              return (
                <Link
                  key={tile.title}
                  to={tile.to}
                  className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200/90 p-6 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_32px_-20px_rgba(37,99,235,0.22)] transition-all flex flex-col justify-between"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-600 to-sky-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                  />
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white transition-all">
                      <Icon className="w-[18px] h-[18px]" />
                    </div>
                    <h3 className="text-base font-bold text-slate-950 group-hover:text-blue-700 transition-colors">
                      {tile.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] text-slate-600 leading-relaxed">
                      {tile.desc}
                    </p>
                  </div>
                  <span className="mt-5 pt-3 border-t border-slate-100 inline-flex items-center justify-between text-xs font-bold text-blue-700">
                    {tile.cta}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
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
                Start Today
              </span>
              <h2
                className="text-2xl sm:text-4xl font-bold text-white tracking-[-0.02em] leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Ready to start building your project with Sernite?
              </h2>
              <p className="mt-3 text-sm sm:text-[15.5px] text-slate-300 leading-relaxed">
                Share your scope and receive a tailored plan and estimate within
                24 hours.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                  to="/request-quote"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-[0_10px_24px_-8px_rgba(37,99,235,0.75)] transition-all"
                >
                  Get a Free Quote
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-white/10 hover:bg-white/18 border border-white/20 transition-colors"
                >
                  Talk to Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Faqs;
