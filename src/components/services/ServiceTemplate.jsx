import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronRight,
  ChevronDown,
  CheckCircle2,
  AlertCircle,
  Mail,
  MessageSquare,
  Sparkles,
} from "lucide-react";

const bentoSpans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-6",
  "lg:col-span-6",
];

const ServiceTemplate = ({ service }) => {
  const [faqState, setFaqState] = useState({ slug: service.slug, idx: 0 });
  const openFaq = faqState.slug === service.slug ? faqState.idx : 0;

  const toggleFaq = (idx) => {
    setFaqState({ slug: service.slug, idx: openFaq === idx ? -1 : idx });
  };

  const HeroIcon = service.icon;

  return (
    <div className="w-full bg-white text-slate-900">
      {/* 1. Centered 380px Hero Banner — matching About, Services, Industries & Contact */}
      <section className="relative overflow-hidden border-b border-slate-200/80 min-h-[320px] sm:min-h-[350px] lg:h-[380px] flex items-center justify-center">
        <img
          src={service.heroImage}
          alt={service.heroAlt}
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/74 via-white/66 to-[#F8FAFC]/92"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_72%_at_50%_50%,rgba(255,255,255,0.93)_0%,rgba(255,255,255,0.52)_64%,rgba(255,255,255,0)_100%)]"
          aria-hidden="true"
        />
        {/* Signature Corner L-brackets */}
        <div
          className="pointer-events-none hidden sm:block absolute top-4 left-5 w-10 h-10 border-t-2 border-l-2 border-blue-600/40 rounded-tl-xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none hidden sm:block absolute bottom-4 right-5 w-10 h-10 border-b-2 border-r-2 border-blue-600/40 rounded-br-xl"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
          {/* Breadcrumb + Service Badge */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-3.5">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex flex-wrap items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/80 text-[11px] font-medium text-slate-600 shadow-xs"
            >
              <Link to="/" className="hover:text-blue-700 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3 h-3 text-slate-400" />
              <Link
                to="/services"
                className="hover:text-blue-700 transition-colors"
              >
                Services
              </Link>
              <ChevronRight className="w-3 h-3 text-slate-400" />
              <span className="text-slate-900 font-semibold">
                {service.name}
              </span>
            </nav>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50/95 backdrop-blur-sm border border-blue-200/80 text-blue-700 text-[10px] font-semibold uppercase tracking-[0.08em]">
              <HeroIcon className="w-3 h-3 text-blue-600" />
              {service.badge}
            </span>
          </div>

          <h1
            className="text-2xl sm:text-4xl lg:text-[42px] font-bold text-slate-950 tracking-[-0.02em] leading-[1.15]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            {service.headlineStart}{" "}
            <span className="relative inline-block text-blue-700">
              {service.headlineHighlight}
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
            {service.subheadline}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/request-quote"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-[0_10px_24px_-10px_rgba(37,99,235,0.65)] transition-all"
            >
              Request a Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-800 bg-white/90 backdrop-blur-sm border border-slate-200 hover:border-blue-300 hover:text-blue-700 shadow-xs transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-blue-600" />
              Talk to an Expert
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Service Overview & Business Problem Solved */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-2.5">
                Overview
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                From Business Challenge to Solution
              </h2>
            </div>

            <div className="self-start sm:self-auto inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white border border-slate-200/90 shadow-xs text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-slate-950 font-bold">
                {service.heroMetric}
              </span>
              <span className="text-slate-400">·</span>
              <span className="text-slate-500">{service.heroMetricLabel}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6">
            {/* The Challenge Card */}
            <div className="relative overflow-hidden rounded-2xl bg-white border border-slate-200/90 border-l-4 border-l-rose-400 shadow-[0_14px_34px_-24px_rgba(15,23,42,0.16)] flex flex-col">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-rose-50/90 blur-2xl"
              />
              <div className="relative z-10 p-6 sm:p-7 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-100 text-rose-700 text-[11px] font-bold uppercase tracking-wider">
                    <AlertCircle className="w-3.5 h-3.5" />
                    The Challenge
                  </span>
                  <span
                    className="text-2xl font-bold text-rose-100 select-none"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    01
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-slate-950 leading-snug">
                  {service.challenge.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {service.challenge.summary}
                </p>

                <div className="mt-5 space-y-2.5 flex-1">
                  {service.challenge.points.map((pt) => (
                    <div
                      key={pt}
                      className="flex items-start gap-3 rounded-xl bg-rose-50/45 border border-rose-100/80 px-3.5 py-2.5 text-[13.5px] text-slate-700 leading-relaxed"
                    >
                      <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* The Sernite Solution Card */}
            <div className="relative overflow-hidden rounded-2xl bg-white border border-blue-200/90 border-l-4 border-l-blue-600 shadow-[0_18px_40px_-24px_rgba(37,99,235,0.28)] flex flex-col">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-blue-100/70 blur-2xl"
              />
              <div className="relative z-10 p-6 sm:p-7 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-bold uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" />
                    The Sernite Solution
                  </span>
                  <span
                    className="text-2xl font-bold text-blue-100 select-none"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    02
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-slate-950 leading-snug">
                  {service.solution.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {service.solution.summary}
                </p>

                <div className="mt-5 space-y-2.5 flex-1">
                  {service.solution.points.map((pt) => (
                    <div
                      key={pt}
                      className="flex items-start gap-3 rounded-xl bg-blue-50/55 border border-blue-100/90 px-3.5 py-2.5 text-[13.5px] text-slate-800 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 3 Impact Stat Cards */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {service.impactStats.map((stat, idx) => (
              <div
                key={stat.label}
                className="group rounded-2xl bg-white border border-slate-200/90 px-5 py-4 flex items-center justify-between gap-3 hover:border-blue-200 hover:shadow-[0_12px_26px_-18px_rgba(37,99,235,0.28)] transition-all"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    0{idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
                      {stat.label}
                    </p>
                    <p className="text-sm font-bold text-slate-950 truncate mt-0.5">
                      {stat.value}
                    </p>
                  </div>
                </div>
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Key Features & Deliverables — Designer Staggered Bento Grid */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-2.5">
                What You Get
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Key Features &amp; Deliverables
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Everything required to take your {service.name.toLowerCase()}{" "}
              project cleanly from concept to production launch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
            {service.features.map((feat, idx) => {
              const Icon = feat.icon;
              const isWide = idx === 0 || idx === 3;
              return (
                <article
                  key={feat.title}
                  className={`${bentoSpans[idx] || "lg:col-span-4"} group relative overflow-hidden rounded-2xl border p-5 sm:p-6 transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between ${
                    isWide
                      ? "bg-gradient-to-br from-[#F8FAFC] via-white to-blue-50/45 border-blue-200/80 hover:border-blue-300 hover:shadow-[0_18px_38px_-20px_rgba(37,99,235,0.28)]"
                      : "bg-white border-slate-200/90 hover:border-blue-200 hover:shadow-[0_16px_34px_-20px_rgba(37,99,235,0.22)]"
                  }`}
                >
                  {/* Animated royal-blue top bar */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                  />

                  {/* Subtle corner radial glow & dots on wide feature cards */}
                  {isWide && (
                    <>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-35 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-10 -right-10 w-32 h-32 rounded-full bg-blue-100/60 blur-2xl"
                      />
                    </>
                  )}

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center transition-all duration-200 group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white group-hover:shadow-[0_10px_20px_-8px_rgba(37,99,235,0.55)]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex items-center gap-2">
                        {isWide && (
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-50 border border-blue-200/80 text-blue-700">
                            Core Feature
                          </span>
                        )}
                        <span
                          className="text-lg font-bold text-slate-200 group-hover:text-blue-200 transition-colors tabular-nums"
                          style={{
                            fontFamily: "'Playfair Display', Georgia, serif",
                          }}
                        >
                          0{idx + 1}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-[16.5px] sm:text-[17.5px] font-bold text-slate-950 group-hover:text-blue-700 transition-colors leading-snug">
                      {feat.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] text-slate-600 leading-relaxed max-w-xl">
                      {feat.desc}
                    </p>
                  </div>

                  <div className="relative z-10 mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11.5px] font-semibold">
                    <span className="inline-flex items-center gap-1.5 text-slate-600 group-hover:text-blue-700 transition-colors">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                      Included in delivery
                    </span>
                    <span className="text-slate-400 group-hover:text-blue-600 transition-colors">
                      {service.name}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Benefits for Your Business — Designer Outcome Cards */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-2.5">
              Business Value
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Benefits for Your Business
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Measurable outcomes focused on growth, clarity, and lower running
              costs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.benefits.map((b, idx) => {
              const Icon = b.icon;
              return (
                <article
                  key={b.title}
                  className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_34px_-20px_rgba(37,99,235,0.24)] transition-all duration-200 flex flex-col justify-between"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-600 to-sky-400 opacity-75 group-hover:opacity-100 transition-opacity"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-8 -right-8 w-24 h-24 rounded-full bg-blue-50/0 group-hover:bg-blue-50/90 transition-colors duration-300"
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center transition-all group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white">
                        <Icon className="w-[18px] h-[18px]" />
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#F8FAFC] border border-slate-200/80 text-slate-600 group-hover:bg-blue-50 group-hover:border-blue-200 group-hover:text-blue-700 transition-colors">
                        {b.metric}
                      </span>
                    </div>

                    <h3 className="text-[15.5px] font-bold text-slate-950 group-hover:text-blue-700 transition-colors">
                      {b.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-slate-600 leading-relaxed">
                      {b.desc}
                    </p>
                  </div>

                  <div className="relative z-10 mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-400 group-hover:text-blue-700 transition-colors">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                      Verified impact
                    </span>
                    <span
                      className="text-sm text-slate-300 group-hover:text-blue-200"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Technologies & Tools We Use — Editorial 4/8 Split Showcase */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Intro Panel */}
            <div className="lg:col-span-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-3">
                Tech Stack
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em] leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Technologies &amp; Tools We Use
              </h2>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                Proven, well-supported frameworks and platforms selected
                specifically for {service.name.toLowerCase()} reliability and
                long-term growth.
              </p>

              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F8FAFC] border border-slate-200/80 text-xs font-semibold text-slate-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                  {service.techStack.length} Core Tools
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F8FAFC] border border-slate-200/80 text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                  Production Ready
                </span>
              </div>

              <Link
                to="/services"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors group"
              >
                Explore all capabilities
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Right 4x2 Designer Monogram Grid */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
              {service.techStack.map((tool, idx) => (
                <div
                  key={tool.name}
                  className="group relative overflow-hidden rounded-2xl bg-[#F8FAFC] border border-slate-200/90 p-4 sm:p-5 flex flex-col items-start justify-between gap-4 hover:bg-white hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_30px_-18px_rgba(15,23,42,0.18)] transition-all duration-200"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                    style={{ backgroundColor: tool.color }}
                  />

                  <div className="w-full flex items-center justify-between">
                    <span
                      className="w-11 h-11 rounded-xl border text-xs font-extrabold tracking-tight flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
                      style={{
                        backgroundColor: `${tool.color}14`,
                        color: tool.color,
                        borderColor: `${tool.color}30`,
                      }}
                    >
                      {tool.short}
                    </span>
                    <span
                      className="text-xs font-bold text-slate-300 group-hover:text-slate-400 transition-colors tabular-nums"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      0{idx + 1}
                    </span>
                  </div>

                  <div>
                    <p className="text-[14px] font-bold text-slate-900 group-hover:text-slate-950 leading-snug">
                      {tool.name}
                    </p>
                    <p className="text-[11px] font-medium text-slate-500 mt-0.5">
                      Core Stack
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Our Project Workflow (5-Step Connected Timeline) */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-11">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-2.5">
              Our Workflow
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              How We Deliver This Service
            </h2>
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-[22px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-blue-200 via-blue-500 to-blue-200"
            />

            {service.workflow.map((w) => (
              <div
                key={w.step}
                className="group relative flex flex-col items-start lg:items-center"
              >
                <div className="relative z-10 w-11 h-11 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 text-white text-xs font-bold flex items-center justify-center shadow-[0_8px_18px_-6px_rgba(37,99,235,0.65)] ring-4 ring-[#F8FAFC] mb-4 group-hover:scale-110 transition-transform">
                  {w.step}
                </div>

                <div className="relative overflow-hidden w-full flex-1 rounded-2xl bg-white border border-slate-200/90 p-5 lg:text-center hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_14px_28px_-18px_rgba(37,99,235,0.24)] transition-all">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-600 to-sky-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-2 right-2 text-5xl font-bold text-slate-100 select-none leading-none"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {w.step}
                  </span>

                  <div className="relative z-10">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[10.5px] font-bold uppercase tracking-wider mb-2.5">
                      {w.duration}
                    </span>
                    <h3 className="text-[14.5px] font-bold text-slate-950 leading-snug group-hover:text-blue-700 transition-colors">
                      {w.title}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] text-slate-600 leading-relaxed">
                      {w.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Related Projects / Case Studies — Editorial Featured + Pair */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-2.5">
                Related Work
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Projects Using {service.name}
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-blue-700 bg-[#F8FAFC] border border-slate-200 hover:border-blue-200 hover:bg-blue-50/60 transition-colors shrink-0"
            >
              View Portfolio
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {service.relatedProjects.length > 0 && (
            <div className="space-y-5">
              {/* Featured Top Card (01) */}
              {(() => {
                const featured = service.relatedProjects[0];
                return (
                  <Link
                    to={featured.link}
                    className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#F8FAFC] via-white to-blue-50/35 border border-slate-200/90 hover:border-blue-300 hover:shadow-[0_20px_44px_-22px_rgba(37,99,235,0.28)] transition-all duration-200 grid grid-cols-1 lg:grid-cols-12 items-stretch"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                    />

                    {/* Left Framed Image */}
                    <div className="lg:col-span-6 p-3 sm:p-4">
                      <div className="relative h-full overflow-hidden rounded-xl bg-slate-100 border border-slate-200/80">
                        <img
                          src={featured.image}
                          alt={featured.title}
                          className="w-full h-full aspect-[16/10] lg:aspect-auto lg:min-h-[250px] object-cover object-center block group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/95 backdrop-blur-md text-slate-800 border border-white/80 shadow-xs">
                          {featured.industry}
                        </span>
                        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg text-[10.5px] font-bold uppercase tracking-wider bg-blue-600 text-white shadow-sm">
                          Featured
                        </span>
                      </div>
                    </div>

                    {/* Right Details */}
                    <div className="lg:col-span-6 p-6 sm:p-7 lg:p-8 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[10.5px] font-bold uppercase tracking-wider">
                            {service.name}
                          </span>
                          <span
                            className="text-2xl font-bold text-slate-200 group-hover:text-blue-200 transition-colors"
                            style={{
                              fontFamily: "'Playfair Display', Georgia, serif",
                            }}
                          >
                            01
                          </span>
                        </div>

                        <h3
                          className="text-xl sm:text-2xl font-bold text-slate-950 group-hover:text-blue-700 transition-colors leading-snug"
                          style={{
                            fontFamily: "'Playfair Display', Georgia, serif",
                          }}
                        >
                          {featured.title}
                        </h3>

                        <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-blue-100 shadow-2xs text-xs sm:text-[13px] font-semibold text-blue-700">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                          <span>{featured.result}</span>
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-200/70 flex items-center justify-between">
                        <span className="text-sm font-semibold text-slate-900 group-hover:text-blue-700 transition-colors">
                          View Case Study
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-600 text-white text-xs font-semibold group-hover:bg-blue-700 transition-colors">
                          Explore
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })()}

              {/* Bottom Pair (02 & 03) — Compact Horizontal Cards */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {service.relatedProjects.slice(1).map((proj, idx) => (
                  <Link
                    key={proj.title}
                    to={proj.link}
                    className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 hover:shadow-[0_18px_36px_-20px_rgba(37,99,235,0.24)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col sm:flex-row items-stretch"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-600 to-sky-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                    />

                    {/* Compact Inset Thumbnail */}
                    <div className="sm:w-[43%] p-2.5 shrink-0">
                      <div className="relative h-full overflow-hidden rounded-xl bg-slate-100 border border-slate-100">
                        <img
                          src={proj.image}
                          alt={proj.title}
                          className="w-full h-full aspect-[16/10] sm:aspect-auto sm:min-h-[170px] object-cover object-center block group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md text-[10.5px] font-semibold bg-white/95 backdrop-blur-md text-slate-800 border border-white/80 shadow-xs">
                          {proj.industry}
                        </span>
                      </div>
                    </div>

                    {/* Right Info */}
                    <div className="flex-1 p-5 sm:pl-2.5 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
                            Case Study
                          </span>
                          <span
                            className="text-lg font-bold text-slate-200 group-hover:text-blue-200 transition-colors tabular-nums"
                            style={{
                              fontFamily: "'Playfair Display', Georgia, serif",
                            }}
                          >
                            0{idx + 2}
                          </span>
                        </div>
                        <h3 className="text-[16px] font-bold text-slate-950 group-hover:text-blue-700 transition-colors leading-snug">
                          {proj.title}
                        </h3>
                        <p className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50/80 border border-blue-100/80 text-[11.5px] font-semibold text-blue-700">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{proj.result}</span>
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-800 group-hover:text-blue-700 transition-colors">
                          View Case Study
                        </span>
                        <span className="w-7 h-7 rounded-full bg-[#F8FAFC] border border-slate-200/80 text-blue-700 flex items-center justify-center transition-all group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white group-hover:translate-x-0.5">
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 8. Service-Specific FAQs */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-3">
                FAQs
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em] leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {service.name} Questions
              </h2>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                Straight answers about timelines, ownership, pricing, and
                post-launch care.
              </p>

              <div className="mt-6 rounded-2xl bg-white border border-slate-200/90 p-5 shadow-xs">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-1">
                  Have a specific requirement?
                </p>
                <p className="text-[13px] text-slate-600 leading-relaxed">
                  Share your rough idea and we&apos;ll send back a realistic
                  plan and estimate.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link
                    to="/request-quote"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                  >
                    Get Estimate
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-[#F8FAFC] border border-slate-200 hover:border-blue-200 hover:text-blue-700 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-3">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className={`rounded-2xl bg-white border overflow-hidden transition-all duration-200 ${
                      isOpen
                        ? "border-blue-200 border-l-[3px] border-l-blue-600 shadow-[0_14px_30px_-20px_rgba(37,99,235,0.28)]"
                        : "border-slate-200/90 hover:border-slate-300"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4.5 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`text-xs font-bold shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
                            isOpen
                              ? "bg-blue-600 text-white"
                              : "bg-[#F8FAFC] border border-slate-200/80 text-slate-500"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span className="text-[14.5px] sm:text-[15.5px] font-bold text-slate-950">
                          {faq.q}
                        </span>
                      </div>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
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
                      <div className="px-5 sm:px-6 pb-5 pt-0 pl-[62px] sm:pl-[66px] text-[13.5px] sm:text-sm text-slate-600 leading-relaxed">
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

      {/* 9. Strong Bottom Call-to-Action Banner */}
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
                Ready to start your {service.name} project?
              </h2>
              <p className="mt-3 text-sm sm:text-[15.5px] text-slate-300 leading-relaxed">
                Share your requirements and get a tailored proposal within 24
                hours.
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
    </div>
  );
};

export default ServiceTemplate;
