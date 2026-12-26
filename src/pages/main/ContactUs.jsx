import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import {
  ArrowRight,
  ChevronRight,
  ChevronDown,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Calculator,
  Briefcase,
  HelpCircle,
  ExternalLink,
  Navigation,
  User,
  ShieldCheck,
  Copy,
  Check,
  Building2,
} from "lucide-react";
import heroBg from "../../assets/contact-hero-bg.jpg";

/* -------------------------------------------------------------------------- */
/*                                 STATIC DATA                                */
/* -------------------------------------------------------------------------- */

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const inquiryOptions = [
  "General Inquiry",
  "Web/App Development",
  "Partnership",
  "Support",
  "Other",
];

const contactDetails = [
  {
    label: "Email",
    value: "hello@sernitetech.com",
    sub: "Best for project briefs & proposals",
    href: "mailto:hello@sernitetech.com",
    icon: Mail,
  },
  {
    label: "Phone",
    value: "+91 98765 43210",
    sub: "Direct line during business hours",
    href: "tel:+919876543210",
    icon: Phone,
  },
  {
    label: "Office Address",
    value: "Bengaluru & Noida, India",
    sub: "Indiranagar Tech Park, Bengaluru 560038",
    href: "#office-map",
    icon: MapPin,
  },
  {
    label: "Working Hours",
    value: "Mon – Fri, 9:30 AM – 6:30 PM",
    sub: "Indian Standard Time (IST)",
    href: null,
    icon: Clock,
  },
];

const quickSupportCards = [
  {
    num: "01",
    badge: "Estimate",
    title: "Need a Project Estimate?",
    desc: "Share your scope, timeline, and budget range to receive a structured proposal.",
    cta: "Request a Quote",
    link: "/request-quote",
    icon: Calculator,
  },
  {
    num: "02",
    badge: "Careers",
    title: "Looking for a Job?",
    desc: "Explore open engineering, design, and product roles across our growing team.",
    cta: "View Careers",
    link: "/careers",
    icon: Briefcase,
  },
  {
    num: "03",
    badge: "Help Center",
    title: "Read Quick Answers",
    desc: "Find clear answers about timelines, process, source code ownership, and support.",
    cta: "Visit FAQs",
    link: "/faqs",
    icon: HelpCircle,
  },
];

const offices = [
  {
    id: "bengaluru",
    city: "Bengaluru",
    role: "Headquarters",
    name: "Sernite HQ — Bengaluru",
    address: "Indiranagar Tech Park, 100 Feet Rd, Bengaluru, Karnataka 560038",
    hours: "Mon – Fri · 9:30 AM – 6:30 PM IST",
    phone: "+91 98765 43210",
    mapEmbed:
      "https://maps.google.com/maps?q=Indiranagar,%20Bengaluru,%20Karnataka,%20India&t=&z=13&ie=UTF8&iwloc=&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Indiranagar,+Bengaluru,+Karnataka,+India",
  },
  {
    id: "noida",
    city: "Noida",
    role: "Engineering Hub",
    name: "Sernite Studio — Noida",
    address: "Sector 62 Tech Hub, NH-24 Corridor, Noida, Uttar Pradesh 201309",
    hours: "Mon – Fri · 9:30 AM – 6:30 PM IST",
    phone: "+91 98765 43211",
    mapEmbed:
      "https://maps.google.com/maps?q=Sector%2062,%20Noida,%20Uttar%20Pradesh,%20India&t=&z=13&ie=UTF8&iwloc=&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Sector+62,+Noida,+Uttar+Pradesh,+India",
  },
];

const contactFaqs = [
  {
    num: "01",
    question: "How quickly does your team respond?",
    answer:
      "We reply to every inquiry within 24 business hours — usually much sooner during Mon–Fri working hours (IST). Urgent support queries are prioritized immediately.",
  },
  {
    num: "02",
    question: "Do you offer a free initial consultation?",
    answer:
      "Yes. Your first discovery call is completely free. We review your idea, suggest the right tech stack, and share a realistic milestone plan before any commitment.",
  },
  {
    num: "03",
    question: "Do you work with international clients?",
    answer:
      "Yes, we collaborate smoothly with startups and teams across India, Europe, the Middle East, and North America with overlapping daily stand-ups and async updates.",
  },
  {
    num: "04",
    question: "Will my project details remain confidential?",
    answer:
      "Absolutely. Everything you share via our contact form stays private, and we are happy to sign a mutual NDA prior to deeper technical or product discussions.",
  },
];

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
    <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
  </svg>
);

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const socialLinks = [
  { label: "LinkedIn", href: "#", icon: LinkedInIcon },
  { label: "GitHub", href: "#", icon: GitHubIcon },
  { label: "X / Twitter", href: "#", icon: XIcon },
  { label: "Instagram", href: "#", icon: InstagramIcon },
];

const initialForm = {
  name: "",
  email: "",
  phone: "",
  subject: "General Inquiry",
  message: "",
};

/* -------------------------------------------------------------------------- */
/*                             CONTACT US COMPONENT                           */
/* -------------------------------------------------------------------------- */

const ContactUs = () => {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', text: string }
  const [openFaq, setOpenFaq] = useState(0);
  const [copiedKey, setCopiedKey] = useState(null);
  const [activeOfficeId, setActiveOfficeId] = useState("bengaluru");
  const activeOffice =
    offices.find((o) => o.id === activeOfficeId) || offices[0];

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      toast.success(`${key} copied!`);
      setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch {
      toast.error("Could not copy automatically.");
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = "Please enter your full name.";
    } else if (formData.name.trim().length < 2) {
      nextErrors.name = "Name should be at least 2 characters.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!emailRegex.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (formData.phone.trim()) {
      const cleaned = formData.phone.replace(/[\s\-()+]/g, "");
      if (!/^\d{7,15}$/.test(cleaned)) {
        nextErrors.phone = "Please enter a valid phone number.";
      }
    }

    if (!formData.message.trim()) {
      nextErrors.message = "Please write a brief message.";
    } else if (formData.message.trim().length < 10) {
      nextErrors.message = "Message should be at least 10 characters.";
    }

    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (status) setStatus(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setStatus(null);

    try {
      const response = await axios.post(`${API_BASE_URL}/contacts`, {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        subject: formData.subject,
        message: formData.message.trim(),
      });

      if (response.status === 200 || response.status === 201) {
        const msg =
          response.data?.message ||
          "Thanks! We've received your message and will reply within 24 hours.";
        setStatus({ type: "success", text: msg });
        toast.success("Message sent successfully!");
        setFormData(initialForm);
        setErrors({});
      }
    } catch (err) {
      const serverMsg = err.response?.data?.message;
      const fallback = err.request
        ? "Could not reach our server right now. Please email us directly at hello@sernitetech.com."
        : "Something went wrong while sending your message. Please try again.";
      const message = serverMsg || fallback;
      setStatus({ type: "error", text: message });
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    "w-full rounded-xl bg-[#F8FAFC] border py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-all duration-150 focus:bg-white focus:outline-none focus:ring-4";

  const fieldClass = (hasError, hasIcon = false) =>
    `${inputBase} ${hasIcon ? "pl-10 pr-3.5" : "px-3.5"} ${
      hasError
        ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/10"
        : "border-slate-200/90 hover:border-slate-300 focus:border-blue-500 focus:ring-blue-500/10"
    }`;

  return (
    <div className="w-full bg-white text-slate-900">
      {/* 1. Page Hero Banner — Dedicated Contact Reception Background */}
      <section className="relative overflow-hidden border-b border-slate-200/80 min-h-[300px] sm:min-h-[340px] lg:h-[380px] flex items-center justify-center">
        <img
          src={heroBg}
          alt="Sernite modern office reception and client consultation lounge"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/70 via-white/62 to-[#F8FAFC]/90"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_58%_68%_at_50%_50%,rgba(255,255,255,0.92)_0%,rgba(255,255,255,0.45)_62%,rgba(255,255,255,0)_100%)]"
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
              <span className="text-slate-900 font-semibold">Contact Us</span>
            </nav>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50/95 backdrop-blur-sm border border-blue-200/80 text-blue-700 text-[10px] font-semibold uppercase tracking-[0.08em]">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              Get in Touch
            </span>
          </div>

          <h1
            className="text-2xl sm:text-4xl lg:text-[44px] font-bold text-slate-950 tracking-[-0.02em] leading-[1.15]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Let&apos;s Talk About Your{" "}
            <span className="relative inline-block text-blue-700">
              Next Project.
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

          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-[15.5px] text-slate-700 leading-relaxed">
            Have a question, exploring a partnership, or ready to build something
            new? Our team is here to help you move forward with clarity.
          </p>
        </div>
      </section>

      {/* 2. Main Split Contact Section */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
            {/* Left Side: Crisp Royal-Blue + White Contact Information Card (~40%) */}
            <aside className="lg:col-span-5 rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-[0_18px_46px_-28px_rgba(37,99,235,0.28)] flex flex-col justify-between">
              {/* Top Royal-Blue Brand Header Band */}
              <div className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-sky-600 text-white p-6 sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-30 bg-[radial-gradient(rgba(255,255,255,0.55)_1px,transparent_1px)] [background-size:18px_18px]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-white/15 blur-2xl"
                />

                <div className="relative z-10">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-[11px] font-semibold text-white mb-4">
                    <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
                    Replies within 24 hours
                  </span>

                  <h2
                    className="text-2xl sm:text-[27px] font-bold text-white tracking-[-0.015em] leading-snug"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    Contact Information
                  </h2>
                  <p className="mt-1.5 text-[13.5px] text-blue-100 leading-relaxed">
                    Pick any channel below to speak directly with our product
                    and engineering leads.
                  </p>
                </div>
              </div>

              {/* Interactive Contact Rows */}
              <div className="flex-1 p-5 sm:p-6 space-y-3 bg-white">
                {contactDetails.map((item) => {
                  const Icon = item.icon;
                  const canCopy =
                    item.label === "Email" || item.label === "Phone";
                  const isCopied = copiedKey === item.label;

                  return (
                    <div
                      key={item.label}
                      className="group flex items-start justify-between gap-3 rounded-xl border border-slate-200/85 bg-[#F8FAFC]/80 p-3.5 hover:bg-white hover:border-blue-200 hover:shadow-[0_10px_24px_-16px_rgba(37,99,235,0.3)] transition-all duration-200"
                    >
                      {item.href ? (
                        <a
                          href={item.href}
                          className="flex items-start gap-3.5 min-w-0 flex-1"
                        >
                          <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/90 text-blue-600 flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white group-hover:shadow-[0_8px_16px_-6px_rgba(37,99,235,0.5)]">
                            <Icon className="w-[18px] h-[18px]" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-slate-400">
                              {item.label}
                            </p>
                            <p className="text-[14.5px] font-bold text-slate-950 mt-0.5 truncate group-hover:text-blue-700 transition-colors">
                              {item.value}
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {item.sub}
                            </p>
                          </div>
                        </a>
                      ) : (
                        <div className="flex items-start gap-3.5 min-w-0 flex-1">
                          <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/90 text-blue-600 flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white group-hover:shadow-[0_8px_16px_-6px_rgba(37,99,235,0.5)]">
                            <Icon className="w-[18px] h-[18px]" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-slate-400">
                              {item.label}
                            </p>
                            <p className="text-[14.5px] font-bold text-slate-950 mt-0.5">
                              {item.value}
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {item.sub}
                            </p>
                          </div>
                        </div>
                      )}

                      {canCopy && (
                        <button
                          type="button"
                          onClick={() => handleCopy(item.label, item.value)}
                          title={`Copy ${item.label}`}
                          aria-label={`Copy ${item.label}`}
                          className={`mt-1 w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                            isCopied
                              ? "bg-emerald-50 border-emerald-200 text-emerald-600"
                              : "bg-white border-slate-200 text-slate-400 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50/60"
                          }`}
                        >
                          {isCopied ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Trust Strip + Social Links Footer */}
              <div className="px-5 sm:px-6 py-4 bg-[#F8FAFC] border-t border-slate-200/80 space-y-3.5">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11.5px] font-semibold text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                    Free Discovery Call
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                    NDA Available
                  </span>
                </div>

                <div className="pt-3 border-t border-slate-200/70 flex items-center justify-between gap-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Connect With Us
                  </span>
                  <div className="flex items-center gap-2">
                    {socialLinks.map((social) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={social.label}
                          href={social.href}
                          aria-label={social.label}
                          className="w-8 h-8 rounded-lg bg-white border border-slate-200/90 flex items-center justify-center text-slate-600 hover:text-white hover:bg-blue-600 hover:border-blue-600 transition-colors"
                        >
                          <Icon />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </aside>

            {/* Right Side: Polished Interactive Contact Form (~60%) */}
            <div className="lg:col-span-7 relative rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-[0_18px_46px_-28px_rgba(15,23,42,0.18)] flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="h-[3px] w-full bg-gradient-to-r from-blue-600 via-sky-400 to-blue-600"
              />

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-center">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-6">
                  <div>
                    <h2
                      className="text-2xl sm:text-[27px] font-bold text-slate-950 tracking-[-0.015em]"
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                      }}
                    >
                      Send Us a Message
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      Share a few quick details — fields marked{" "}
                      <span className="text-rose-500 font-semibold">*</span> are
                      required.
                    </p>
                  </div>

                  <span className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-[11px] font-semibold text-emerald-700 shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Private &amp; Secure
                  </span>
                </div>

                {status && (
                  <div
                    role="alert"
                    className={`mb-5 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                      status.type === "success"
                        ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                        : "bg-rose-50 border-rose-200 text-rose-800"
                    }`}
                  >
                    {status.type === "success" ? (
                      <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-600" />
                    ) : (
                      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-rose-600" />
                    )}
                    <span>{status.text}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Interactive Inquiry Type Pills */}
                  <div>
                    <span className="block text-xs font-semibold text-slate-700 mb-2">
                      What can we help you with?
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {inquiryOptions.map((opt) => {
                        const active = formData.subject === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setFormData((prev) => ({ ...prev, subject: opt }))
                            }
                            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                              active
                                ? "bg-blue-600 text-white border-blue-600 shadow-[0_6px_16px_-8px_rgba(37,99,235,0.75)]"
                                : "bg-[#F8FAFC] text-slate-700 border-slate-200 hover:border-blue-300 hover:text-blue-700 hover:bg-blue-50/50"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Full Name + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Full Name <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Rahul Sharma"
                          className={fieldClass(errors.name, true)}
                        />
                      </div>
                      {errors.name && (
                        <p className="mt-1 text-xs font-medium text-rose-600">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Email Address <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="rahul@company.com"
                          className={fieldClass(errors.email, true)}
                        />
                      </div>
                      {errors.email && (
                        <p className="mt-1 text-xs font-medium text-rose-600">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Phone Number{" "}
                      <span className="text-slate-400 font-normal">
                        (optional — helpful if you prefer a quick call)
                      </span>
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className={fieldClass(errors.phone, true)}
                      />
                    </div>
                    {errors.phone && (
                      <p className="mt-1 text-xs font-medium text-rose-600">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Message with live character count */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Your Message <span className="text-rose-500">*</span>
                      </label>
                      <span className="text-[11px] font-medium text-slate-400 tabular-nums">
                        {formData.message.length}/1000
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      maxLength={1000}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project, goals, rough timeline, or any question you have..."
                      className={`${fieldClass(errors.message, false)} resize-y min-h-[128px]`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs font-medium text-rose-600">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Action Row */}
                  <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                      <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
                      Your details are never shared with third parties.
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-blue-400 disabled:to-blue-400 disabled:cursor-not-allowed shadow-[0_12px_26px_-10px_rgba(37,99,235,0.65)] hover:shadow-[0_16px_30px_-10px_rgba(37,99,235,0.75)] hover:-translate-y-0.5 transition-all cursor-pointer shrink-0"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Message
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
      </section>

      {/* 3. Quick Support Cards (3 Designer Action Cards) */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-2.5">
                Quick Shortcuts
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Looking for something specific?
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Jump straight to the right team or resource without filling out a
              general inquiry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {quickSupportCards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.num}
                  to={card.link}
                  className="group relative rounded-2xl bg-white border border-slate-200/90 p-6 overflow-hidden hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_36px_-20px_rgba(37,99,235,0.25)] transition-all duration-200 flex flex-col justify-between"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 rounded-full bg-blue-50/0 group-hover:bg-blue-50/90 transition-colors duration-300"
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center transition-all duration-200 group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white group-hover:shadow-[0_8px_18px_-6px_rgba(37,99,235,0.45)]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[10.5px] font-bold uppercase tracking-wider bg-[#F8FAFC] border border-slate-200/80 text-slate-600 group-hover:bg-blue-50 group-hover:border-blue-200 group-hover:text-blue-700 transition-colors">
                        {card.badge}
                      </span>
                    </div>

                    <h3 className="text-[17px] font-bold text-slate-950 group-hover:text-blue-700 transition-colors leading-snug">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] text-slate-600 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>

                  <div className="relative z-10 mt-6 pt-3.5 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-sm font-semibold text-blue-700">
                      {card.cta}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-[#F8FAFC] border border-slate-200/80 text-blue-700 flex items-center justify-center transition-all duration-200 group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white group-hover:translate-x-0.5">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Interactive Office Location Map Section */}
      <section id="office-map" className="py-14 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-2.5">
                Our Offices
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Visit Our Studio
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Meet our engineering and product leads in person across Bengaluru
              &amp; Noida, or hop on a video walkthrough from anywhere.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
            {/* Left: Interactive Studio Switcher */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                {offices.map((office) => {
                  const isActive = office.id === activeOffice.id;
                  return (
                    <button
                      key={office.id}
                      type="button"
                      onClick={() => setActiveOfficeId(office.id)}
                      className={`w-full text-left rounded-2xl p-5 border transition-all duration-200 cursor-pointer ${
                        isActive
                          ? "bg-white border-blue-300 shadow-[0_14px_30px_-18px_rgba(37,99,235,0.28)] ring-1 ring-blue-100"
                          : "bg-[#F8FAFC] border-slate-200/90 hover:bg-white hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3 mb-2.5">
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                              isActive
                                ? "bg-blue-600 text-white"
                                : "bg-white border border-slate-200/80 text-slate-500"
                            }`}
                          >
                            <Building2 className="w-4 h-4" />
                          </div>
                          <div>
                            <h3 className="text-[15px] font-bold text-slate-950 leading-tight">
                              {office.city}
                            </h3>
                            <span
                              className={`text-[10.5px] font-semibold uppercase tracking-wider ${
                                isActive ? "text-blue-700" : "text-slate-500"
                              }`}
                            >
                              {office.role}
                            </span>
                          </div>
                        </div>
                        <span
                          className={`w-2.5 h-2.5 rounded-full mt-1.5 transition-colors ${
                            isActive ? "bg-blue-600" : "bg-slate-300"
                          }`}
                        />
                      </div>

                      <p className="text-[13px] text-slate-600 leading-relaxed">
                        {office.address}
                      </p>

                      <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1.5 font-medium">
                          <Clock className="w-3.5 h-3.5 text-blue-600" />
                          {office.hours}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <a
                href={activeOffice.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-slate-950 hover:bg-blue-700 shadow-xs transition-colors"
              >
                <Navigation className="w-4 h-4" />
                Get Directions to {activeOffice.city}
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>
            </div>

            {/* Right: Crisp Embedded Map */}
            <div className="lg:col-span-8 relative rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-100 shadow-xs min-h-[300px] sm:min-h-[380px]">
              <iframe
                key={activeOffice.id}
                title={activeOffice.name}
                src={activeOffice.mapEmbed}
                className="w-full h-full min-h-[300px] sm:min-h-[380px] border-0 grayscale-[20%] contrast-[1.03] block"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              <div className="hidden sm:flex items-center gap-2.5 absolute top-4 left-4 px-3.5 py-2 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-md">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-slate-900">
                  {activeOffice.name}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Mini Contact FAQ Split Section */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Intro + Direct Help Card */}
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-semibold uppercase tracking-wider mb-3">
                Quick Answers
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em] leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Before You Reach Out
              </h2>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                Quick answers to the most common questions about response times,
                discovery calls, and privacy.
              </p>

              <div className="mt-6 rounded-2xl bg-white border border-slate-200/90 p-5 shadow-xs">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-1">
                  Still have a question?
                </p>
                <p className="text-[13px] text-slate-600 leading-relaxed">
                  Reach our team directly and get a practical answer without
                  waiting in a ticket queue.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href="mailto:hello@sernitetech.com"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Email Us
                  </a>
                  <a
                    href="tel:+919876543210"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-[#F8FAFC] border border-slate-200 hover:border-blue-200 hover:text-blue-700 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Call Now
                  </a>
                </div>
              </div>
            </div>

            {/* Right Accordion List */}
            <div className="lg:col-span-8 space-y-3">
              {contactFaqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.num}
                    className={`rounded-2xl bg-white border overflow-hidden transition-all duration-200 ${
                      isOpen
                        ? "border-blue-200 border-l-[3px] border-l-blue-600 shadow-[0_14px_30px_-20px_rgba(37,99,235,0.28)]"
                        : "border-slate-200/90 hover:border-slate-300"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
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
                          {faq.num}
                        </span>
                        <span className="text-[14.5px] sm:text-[15.5px] font-bold text-slate-950">
                          {faq.question}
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
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Polished Light Bottom CTA Strip */}
      <section className="py-12 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#F8FAFC] via-white to-blue-50/45 border border-slate-200/90 px-6 py-7 sm:px-9 sm:py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-[0_14px_32px_-24px_rgba(15,23,42,0.16)]">
            <span
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-blue-600/25 rounded-tl-lg"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-blue-600/25 rounded-br-lg"
            />

            <div className="relative z-10">
              <span className="inline-block text-[10.5px] font-bold uppercase tracking-[0.08em] text-blue-700 mb-1">
                Explore Sernite
              </span>
              <h2
                className="text-xl sm:text-2xl font-bold text-slate-950"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Prefer exploring our work first?
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Browse delivered products and technical capabilities at your own
                pace.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-[0_8px_20px_-8px_rgba(37,99,235,0.55)] transition-all"
              >
                View Portfolio
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-800 bg-white border border-slate-200 hover:border-blue-200 hover:text-blue-700 transition-colors"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
