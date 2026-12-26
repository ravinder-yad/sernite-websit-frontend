import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  ArrowRight,
  ChevronRight,
  ChevronDown,
  User,
  Mail,
  Phone,
  Building2,
  Link2,
  FileText,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Send,
  Star,
  Clock,
  Sparkles,
  Home as HomeIcon,
} from "lucide-react";

import heroBg from "../../assets/contact-hero-bg.jpg";
import api from "../../api/axios";

/* -------------------------------------------------------------------------- */
/*                                 STATIC DATA                                */
/* -------------------------------------------------------------------------- */

const serviceOptions = [
  "Web Development",
  "Mobile App (Android/iOS)",
  "AI & ML",
  "E-commerce",
  "UI/UX Design",
  "Cloud/DevOps",
  "CRM/ERP",
  "Custom Software",
];

const budgetOptions = [
  "Under $1,000",
  "$1,000 – $5,000",
  "$5,000 – $15,000",
  "$15,000+",
  "Not Sure Yet",
];

const timelineOptions = ["ASAP", "1–2 Months", "3–6 Months", "Flexible"];

const nextSteps = [
  {
    num: "01",
    title: "Requirement Review",
    desc: "Our tech leads carefully review your scope, goals, and reference links.",
  },
  {
    num: "02",
    title: "Discovery Call",
    desc: "A quick 15–20 minute call to align on features, priorities, and questions.",
  },
  {
    num: "03",
    title: "Detailed Proposal",
    desc: "Receive a clear roadmap, milestone timeline, and transparent cost estimate.",
  },
];

const quoteFaqs = [
  {
    num: "01",
    q: "Is requesting a quote completely free?",
    a: "Yes. Sharing your requirements, jumping on the initial discovery call, and receiving a tailored proposal carry zero cost or commitment.",
  },
  {
    num: "02",
    q: "How is the cost estimate calculated?",
    a: "We base estimates on total feature complexity, number of screens/modules, third-party integrations, and target delivery timeline — broken down clearly by milestone.",
  },
  {
    num: "03",
    q: "Do you offer both fixed-price and dedicated team models?",
    a: "Yes. Fixed-price works great when scope is well defined (websites, MVPs, redesigns). Dedicated monthly teams fit evolving products needing ongoing sprints.",
  },
  {
    num: "04",
    q: "Will my project idea stay safe and confidential?",
    a: "Always. Everything submitted through this form remains strictly private, and we happily sign a mutual NDA before deeper technical discussions.",
  },
];

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  services: ["Web Development"],
  budget: "$1,000 – $5,000",
  timeline: "1–2 Months",
  summary: "",
  referenceUrl: "",
  attachmentUrl: "",
  ndaRequired: true,
};

/* -------------------------------------------------------------------------- */
/*                           REQUEST QUOTE COMPONENT                          */
/* -------------------------------------------------------------------------- */

const RequestQuote = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submittedRef, setSubmittedRef] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  const handleField = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    if (submitError) setSubmitError("");
  };

  const toggleService = (srv) => {
    setForm((prev) => {
      const exists = prev.services.includes(srv);
      const next = exists
        ? prev.services.filter((item) => item !== srv)
        : [...prev.services, srv];
      return { ...prev, services: next };
    });
    if (errors.services) setErrors((prev) => ({ ...prev, services: "" }));
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = "Please enter your full name.";
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      next.email = "Please enter your work email.";
    } else if (!emailRe.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (form.phone.trim()) {
      const digits = form.phone.replace(/[\s\-()+]/g, "");
      if (!/^\d{7,15}$/.test(digits)) {
        next.phone = "Please enter a valid phone number.";
      }
    }
    if (form.services.length === 0) {
      next.services = "Please select at least one service.";
    }
    if (!form.summary.trim()) {
      next.summary = "Please share a short summary of your project.";
    } else if (form.summary.trim().length < 15) {
      next.summary = "Please write at least 15 characters so we understand your scope.";
    }
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error("Please fix the highlighted fields.");
      return;
    }

    setSubmitting(true);
    setSubmitError("");

    try {
      const payload = {
        name: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        company: form.company.trim(),
        services: form.services,
        budget: form.budget,
        timeline: form.timeline,
        message: form.summary.trim(),
        referenceUrl: form.referenceUrl.trim(),
        attachmentUrl: form.attachmentUrl.trim(),
        ndaRequired: form.ndaRequired,
      };

      const res = await api.post("/inquiries", payload);
      if (res.status === 200 || res.status === 201) {
        const refId =
          res.data?.referenceId ||
          res.data?.inquiry?._id?.slice(-6)?.toUpperCase() ||
          String(Date.now()).slice(-3);
        setSubmittedRef({
          code: String(refId).startsWith("SRN-")
            ? refId
            : `SRN-2026-${refId}`,
          services: form.services,
          timeline: form.timeline,
          budget: form.budget,
          email: form.email.trim(),
        });
        toast.success("Quote request received!");
      }
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        "Could not reach our server right now. Please email your brief directly to hello@sernitetech.com.";
      setSubmitError(msg);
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
      {/* 1. Centered 380px Hero Banner */}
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
              <span className="text-slate-900 font-semibold">
                Request a Quote
              </span>
            </nav>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50/95 backdrop-blur-sm border border-blue-200/80 text-blue-700 text-[10px] font-semibold uppercase tracking-[0.08em]">
              <Sparkles className="w-3 h-3 text-blue-600" />
              Start Your Project
            </span>
          </div>

          <h1
            className="text-2xl sm:text-4xl lg:text-[44px] font-bold text-slate-950 tracking-[-0.02em] leading-[1.15]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Get a Custom Proposal for{" "}
            <span className="relative inline-block text-blue-700">
              Your Project.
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
            Share your requirements below and our engineering team will send you
            a clear timeline, roadmap, and cost estimate within 24–48 hours.
          </p>

          {/* Quick Trust Pills */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/92 backdrop-blur-md border border-slate-200/85 text-[11.5px] font-semibold text-slate-700 shadow-2xs">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
              Free Consultation
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/92 backdrop-blur-md border border-slate-200/85 text-[11.5px] font-semibold text-slate-700 shadow-2xs">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              NDA Protected
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/92 backdrop-blur-md border border-slate-200/85 text-[11.5px] font-semibold text-slate-700 shadow-2xs">
              <Clock className="w-3.5 h-3.5 text-blue-600" />
              24–48 hr Response
            </span>
          </div>
        </div>
      </section>

      {/* 2. Main Split Layout (Form / Success Card + Sticky Sidebar) */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
            {/* Left Side: Multi-Section Quote Form (~65%) */}
            <div className="lg:col-span-8">
              {submittedRef ? (
                /* 3. Submission Success Confirmation Card */
                <div className="relative overflow-hidden rounded-3xl bg-white border border-emerald-200 shadow-[0_22px_50px_-28px_rgba(16,185,129,0.28)] p-8 sm:p-12 text-center">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[4px] bg-gradient-to-r from-emerald-500 via-teal-400 to-blue-500"
                  />

                  <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto mb-5">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <span className="inline-block px-3.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-xs font-bold text-blue-700 tracking-wide mb-3">
                    Ref ID: #{submittedRef.code}
                  </span>

                  <h2
                    className="text-2xl sm:text-3xl font-bold text-slate-950"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    Quote Request Received!
                  </h2>

                  <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 max-w-lg mx-auto leading-relaxed">
                    Thank you! Our team has received your project brief and will
                    reply to{" "}
                    <strong className="text-slate-900">
                      {submittedRef.email}
                    </strong>{" "}
                    within 24–48 hours.
                  </p>

                  <div className="mt-7 max-w-md mx-auto rounded-2xl bg-[#F8FAFC] border border-slate-200/85 p-4 text-left space-y-2 text-xs sm:text-[13px]">
                    <div className="flex justify-between gap-3">
                      <span className="text-slate-500 font-medium">
                        Services
                      </span>
                      <span className="text-slate-900 font-bold text-right">
                        {submittedRef.services.join(", ")}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-slate-500 font-medium">Budget</span>
                      <span className="text-slate-900 font-bold">
                        {submittedRef.budget}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-slate-500 font-medium">
                        Timeline
                      </span>
                      <span className="text-slate-900 font-bold">
                        {submittedRef.timeline}
                      </span>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <Link
                      to="/"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                    >
                      <HomeIcon className="w-4 h-4" />
                      Back to Home
                    </Link>
                    <Link
                      to="/case-studies"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-800 bg-[#F8FAFC] border border-slate-200 hover:border-blue-200 hover:text-blue-700 transition-colors"
                    >
                      Explore Case Studies
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(initialForm);
                        setSubmittedRef(null);
                      }}
                      className="w-full sm:w-auto text-xs font-semibold text-slate-500 hover:text-blue-700 underline underline-offset-4 cursor-pointer mt-2 sm:mt-0 sm:ml-2"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <div className="relative overflow-hidden rounded-3xl bg-white border border-slate-200/90 shadow-[0_20px_50px_-28px_rgba(15,23,42,0.16)]">
                  <div
                    aria-hidden="true"
                    className="h-[3px] w-full bg-gradient-to-r from-blue-600 via-sky-400 to-blue-600"
                  />

                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="p-6 sm:p-8 lg:p-9 space-y-8"
                  >
                    {submitError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
                      >
                        <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-rose-600" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    {/* GROUP A — About You */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                        <span className="w-7 h-7 rounded-lg bg-blue-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                          A
                        </span>
                        <div>
                          <h2 className="text-base font-bold text-slate-950 leading-tight">
                            About You
                          </h2>
                          <p className="text-xs text-slate-500">
                            Where should we send your custom proposal?
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="quote-name"
                            className="block text-xs font-semibold text-slate-700 mb-1.5"
                          >
                            Full Name <span className="text-rose-500">*</span>
                          </label>
                          <div className="relative">
                            <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                              id="quote-name"
                              name="fullName"
                              type="text"
                              value={form.fullName}
                              onChange={handleField}
                              placeholder="Rahul Sharma"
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
                            htmlFor="quote-email"
                            className="block text-xs font-semibold text-slate-700 mb-1.5"
                          >
                            Work Email <span className="text-rose-500">*</span>
                          </label>
                          <div className="relative">
                            <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                              id="quote-email"
                              name="email"
                              type="email"
                              value={form.email}
                              onChange={handleField}
                              placeholder="rahul@company.com"
                              className={inputClass(errors.email)}
                            />
                          </div>
                          {errors.email && (
                            <p className="mt-1 text-xs font-medium text-rose-600">
                              {errors.email}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="quote-phone"
                            className="block text-xs font-semibold text-slate-700 mb-1.5"
                          >
                            Phone / WhatsApp{" "}
                            <span className="text-slate-400 font-normal">
                              (optional)
                            </span>
                          </label>
                          <div className="relative">
                            <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                              id="quote-phone"
                              name="phone"
                              type="tel"
                              value={form.phone}
                              onChange={handleField}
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
                            htmlFor="quote-company"
                            className="block text-xs font-semibold text-slate-700 mb-1.5"
                          >
                            Company / Organization{" "}
                            <span className="text-slate-400 font-normal">
                              (optional)
                            </span>
                          </label>
                          <div className="relative">
                            <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                              id="quote-company"
                              name="company"
                              type="text"
                              value={form.company}
                              onChange={handleField}
                              placeholder="Acme Labs"
                              className={inputClass(false)}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* GROUP B — Project Scope */}
                    <div className="space-y-5">
                      <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                        <span className="w-7 h-7 rounded-lg bg-blue-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                          B
                        </span>
                        <div>
                          <h2 className="text-base font-bold text-slate-950 leading-tight">
                            Project Scope
                          </h2>
                          <p className="text-xs text-slate-500">
                            Pick the services, rough budget, and ideal timeline.
                          </p>
                        </div>
                      </div>

                      {/* Multi-select Services */}
                      <div>
                        <span className="block text-xs font-semibold text-slate-700 mb-2">
                          Services Required{" "}
                          <span className="text-rose-500">*</span>{" "}
                          <span className="text-slate-400 font-normal">
                            (select one or more)
                          </span>
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {serviceOptions.map((srv) => {
                            const selected = form.services.includes(srv);
                            return (
                              <button
                                key={srv}
                                type="button"
                                onClick={() => toggleService(srv)}
                                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                                  selected
                                    ? "bg-blue-600 text-white border-blue-600 shadow-[0_6px_14px_-6px_rgba(37,99,235,0.65)]"
                                    : "bg-[#F8FAFC] text-slate-700 border-slate-200/90 hover:border-blue-300 hover:text-blue-700"
                                }`}
                              >
                                {srv}
                              </button>
                            );
                          })}
                        </div>
                        {errors.services && (
                          <p className="mt-1.5 text-xs font-medium text-rose-600">
                            {errors.services}
                          </p>
                        )}
                      </div>

                      {/* Budget Range */}
                      <div>
                        <span className="block text-xs font-semibold text-slate-700 mb-2">
                          Estimated Budget Range
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {budgetOptions.map((b) => {
                            const active = form.budget === b;
                            return (
                              <button
                                key={b}
                                type="button"
                                onClick={() =>
                                  setForm((prev) => ({ ...prev, budget: b }))
                                }
                                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                                  active
                                    ? "bg-slate-950 text-white border-slate-950 shadow-sm"
                                    : "bg-[#F8FAFC] text-slate-700 border-slate-200/90 hover:border-slate-400"
                                }`}
                              >
                                {b}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Preferred Timeline */}
                      <div>
                        <span className="block text-xs font-semibold text-slate-700 mb-2">
                          Preferred Timeline
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {timelineOptions.map((t) => {
                            const active = form.timeline === t;
                            return (
                              <button
                                key={t}
                                type="button"
                                onClick={() =>
                                  setForm((prev) => ({ ...prev, timeline: t }))
                                }
                                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                                  active
                                    ? "bg-blue-50 text-blue-700 border-blue-400 ring-2 ring-blue-100"
                                    : "bg-[#F8FAFC] text-slate-700 border-slate-200/90 hover:border-blue-300"
                                }`}
                              >
                                {t}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* GROUP C — Project Details */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                        <span className="w-7 h-7 rounded-lg bg-blue-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                          C
                        </span>
                        <div>
                          <h2 className="text-base font-bold text-slate-950 leading-tight">
                            Project Details
                          </h2>
                          <p className="text-xs text-slate-500">
                            Help us understand what you&apos;re building.
                          </p>
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label
                            htmlFor="quote-summary"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            Project Summary / Requirements{" "}
                            <span className="text-rose-500">*</span>
                          </label>
                          <span className="text-[11px] font-medium text-slate-400 tabular-nums">
                            {form.summary.length}/1500
                          </span>
                        </div>
                        <textarea
                          id="quote-summary"
                          name="summary"
                          rows={5}
                          maxLength={1500}
                          value={form.summary}
                          onChange={handleField}
                          placeholder="Describe your product goals, key features, target users, or any integrations needed..."
                          className={`${inputClass(errors.summary, false)} resize-y min-h-[125px]`}
                        />
                        {errors.summary && (
                          <p className="mt-1 text-xs font-medium text-rose-600">
                            {errors.summary}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="quote-ref"
                            className="block text-xs font-semibold text-slate-700 mb-1.5"
                          >
                            Reference / Existing Website{" "}
                            <span className="text-slate-400 font-normal">
                              (optional)
                            </span>
                          </label>
                          <div className="relative">
                            <Link2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                              id="quote-ref"
                              name="referenceUrl"
                              type="url"
                              value={form.referenceUrl}
                              onChange={handleField}
                              placeholder="https://example.com"
                              className={inputClass(false)}
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="quote-attach"
                            className="block text-xs font-semibold text-slate-700 mb-1.5"
                          >
                            Brief / Figma / Drive Link{" "}
                            <span className="text-slate-400 font-normal">
                              (optional)
                            </span>
                          </label>
                          <div className="relative">
                            <FileText className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                              id="quote-attach"
                              name="attachmentUrl"
                              type="url"
                              value={form.attachmentUrl}
                              onChange={handleField}
                              placeholder="https://drive.google.com/..."
                              className={inputClass(false)}
                            />
                          </div>
                        </div>
                      </div>

                      {/* NDA Checkbox */}
                      <label className="flex items-start gap-3 rounded-xl bg-[#F8FAFC] border border-slate-200/85 p-3.5 cursor-pointer hover:border-blue-200 transition-colors">
                        <input
                          type="checkbox"
                          name="ndaRequired"
                          checked={form.ndaRequired}
                          onChange={handleField}
                          className="mt-0.5 w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                        />
                        <span className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                          <strong className="text-slate-950">
                            Keep this confidential (NDA option)
                          </strong>{" "}
                          — We treat every submitted brief as strictly private
                          and can sign a mutual NDA before our discovery call.
                        </span>
                      </label>
                    </div>

                    {/* Submit Row */}
                    <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <p className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                        <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
                        No spam, no obligation — just an honest proposal.
                      </p>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-blue-400 disabled:to-blue-400 shadow-[0_12px_28px_-10px_rgba(37,99,235,0.68)] hover:-translate-y-0.5 transition-all cursor-pointer shrink-0"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Sending Request...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            Request Free Quote
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>

            {/* Right Side: Sticky "What Happens Next?" Sidebar (~35%) */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
              {/* What Happens Next Card */}
              <div className="overflow-hidden rounded-2xl bg-white border border-slate-200/90 shadow-[0_16px_38px_-26px_rgba(37,99,235,0.28)]">
                <div className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-sky-600 text-white p-6">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-25 bg-[radial-gradient(rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:16px_16px]"
                  />
                  <div className="relative z-10">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 border border-white/20 text-[10.5px] font-bold uppercase tracking-wider mb-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
                      Clear Process
                    </span>
                    <h2
                      className="text-xl font-bold text-white"
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                      }}
                    >
                      What Happens Next?
                    </h2>
                  </div>
                </div>

                <div className="p-6 space-y-5">
                  {nextSteps.map((step, idx) => (
                    <div key={step.num} className="flex items-start gap-3.5">
                      <div className="flex flex-col items-center shrink-0">
                        <span className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center">
                          {step.num}
                        </span>
                        {idx < nextSteps.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="w-px h-7 bg-blue-100 mt-1.5"
                          />
                        )}
                      </div>
                      <div className="min-w-0 pt-0.5">
                        <h3 className="text-sm font-bold text-slate-950">
                          {step.title}
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Direct Contact Fallback */}
              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 p-5 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Prefer talking directly?
                </p>
                <a
                  href="mailto:hello@sernitetech.com"
                  className="flex items-center gap-3 rounded-xl bg-white border border-slate-200/85 p-3 hover:border-blue-200 transition-colors group"
                >
                  <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Mail className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-bold text-slate-900 truncate">
                    hello@sernitetech.com
                  </span>
                </a>
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-3 rounded-xl bg-white border border-slate-200/85 p-3 hover:border-blue-200 transition-colors group"
                >
                  <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Phone className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-bold text-slate-900">
                    +91 98765 43210
                  </span>
                </a>
              </div>

              {/* Mini Client Testimonial */}
              <blockquote className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-xs">
                <div className="flex items-center gap-0.5 text-amber-400 mb-2.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-[13px] text-slate-700 leading-relaxed italic">
                  &ldquo;Clear weekly demos, zero fluff, and a spotless launch
                  that lifted mobile checkout by 65%.&rdquo;
                </p>
                <footer className="mt-3.5 pt-3 border-t border-slate-100 flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-blue-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                    MN
                  </span>
                  <div>
                    <p className="text-xs font-bold text-slate-950 leading-tight">
                      Meera Nair
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Co-Founder, KartNest Retail
                    </p>
                  </div>
                </footer>
              </blockquote>
            </aside>
          </div>
        </div>
      </section>

      {/* 4. Mini Quote FAQ Strip */}
      <section className="py-14 sm:py-16 bg-[#F8FAFC] border-t border-slate-200/80">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-9">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-2.5">
              Pricing &amp; Proposals
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Common Quote Questions
            </h2>
          </div>

          <div className="space-y-3">
            {quoteFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.num}
                  className={`rounded-2xl bg-white border overflow-hidden transition-all duration-200 ${
                    isOpen
                      ? "border-blue-200 border-l-[3px] border-l-blue-600 shadow-[0_12px_28px_-20px_rgba(37,99,235,0.28)]"
                      : "border-slate-200/90 hover:border-slate-300"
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
                        className={`text-xs font-bold shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
                          isOpen
                            ? "bg-blue-600 text-white"
                            : "bg-[#F8FAFC] border border-slate-200/80 text-slate-500"
                        }`}
                      >
                        {faq.num}
                      </span>
                      <span className="text-[14.5px] sm:text-[15px] font-bold text-slate-950">
                        {faq.q}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-blue-600" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-0 pl-[62px] text-[13.5px] text-slate-600 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default RequestQuote;
