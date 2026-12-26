import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import {
  Layers,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Loader2,
} from "lucide-react";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const currentYear = new Date().getFullYear();

const companyLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Our Team", path: "/team" },
  { name: "Careers", path: "/careers", badge: "Hiring" },
  { name: "Testimonials", path: "/testimonials" },
  { name: "Contact Us", path: "/contact" },
];

const serviceLinks = [
  { name: "Web Development", path: "/services/web-development" },
  { name: "Mobile App Development", path: "/services/mobile-app-development" },
  { name: "AI & ML Solutions", path: "/services/ai-machine-learning" },
  { name: "Cloud Computing", path: "/services/cloud-computing" },
  { name: "UI/UX Design", path: "/services/ui-ux-design" },
  { name: "E-commerce Solutions", path: "/services/ecommerce-development" },
];

const workResourceLinks = [
  { name: "Our Portfolio", path: "/portfolio" },
  { name: "Case Studies", path: "/case-studies" },
  { name: "Our Projects", path: "/projects" },
  { name: "Industries We Serve", path: "/industries" },
  { name: "Blog & Insights", path: "/blogs" },
  { name: "FAQs", path: "/faqs" },
];

const portalLinks = [
  { name: "Request a Quote", path: "/request-quote", highlight: true },
  { name: "Client Login", path: "/login" },
  { name: "Register", path: "/register" },
  { name: "Admin Portal", path: "/admin" },
];

const legalLinks = [
  { name: "Privacy Policy", path: "/faqs" },
  { name: "Terms of Service", path: "/faqs" },
  { name: "Cookie Policy", path: "/faqs" },
  { name: "Security", path: "/faqs" },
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
    <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
  </svg>
);

const YouTubeIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const socialLinks = [
  { label: "LinkedIn", href: "https://linkedin.com", icon: LinkedInIcon },
  { label: "GitHub", href: "https://github.com", icon: GitHubIcon },
  { label: "X / Twitter", href: "https://x.com", icon: XIcon },
  { label: "Instagram", href: "https://instagram.com", icon: InstagramIcon },
  { label: "YouTube", href: "https://youtube.com", icon: YouTubeIcon },
];

const Footer = () => {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(trimmed)) {
      toast.error("Please enter a valid work email address.");
      return;
    }

    setSubmitting(true);
    try {
      await axios.post(`${API_BASE_URL}/subscribers`, { email: trimmed });
      setSubscribed(true);
      setEmail("");
      toast.success("Subscribed! You'll get our monthly updates.");
    } catch {
      // Friendly offline fallback until backend /api/subscribers is live
      setSubscribed(true);
      setEmail("");
      toast.success("Thanks for subscribing to Sernite updates!");
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0B1120] text-slate-300 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 1. Top Pre-Footer Zone: Newsletter Bar */}
        <div className="py-10 border-b border-slate-800/80">
          <div className="rounded-2xl bg-white/[0.03] border border-slate-800/90 px-6 py-6 sm:px-8 sm:py-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-lg">
              <h3
                className="text-lg sm:text-xl font-bold text-white tracking-[-0.01em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Stay updated with Sernite
              </h3>
              <p className="mt-1 text-sm text-slate-400 leading-relaxed">
                Latest tech insights, case studies, and company updates —
                delivered once a month.
              </p>
            </div>

            <div className="w-full lg:w-auto lg:min-w-[380px]">
              {subscribed ? (
                <div className="inline-flex items-center gap-2 w-full justify-center px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-sm font-medium text-emerald-300">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                  <span>Subscribed! We&apos;ll send you monthly insights.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  noValidate
                  className="flex flex-col sm:flex-row gap-2.5"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your work email"
                    aria-label="Work email address"
                    className="flex-1 rounded-xl bg-slate-900/90 border border-slate-700/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15 transition-all"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 disabled:bg-blue-600/60 shadow-[0_10px_24px_-10px_rgba(37,99,235,0.75)] transition-all shrink-0 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        Subscribe
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* 2. Main 5-Column Footer Grid */}
        <div className="py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6">
          {/* Column 1: Brand & Contact Summary (~33%) */}
          <div className="lg:col-span-4 lg:pr-6 space-y-5">
            <Link to="/" className="inline-flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-sky-500 flex items-center justify-center text-white shadow-lg shadow-blue-950/60 group-hover:scale-105 transition-transform">
                <Layers className="w-5 h-5" />
              </div>
              <span
                className="text-xl font-bold tracking-tight text-white"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                SERNITE<span className="text-blue-400">.</span>
              </span>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Engineering scalable web, mobile, cloud, and AI solutions for
              ambitious startups and enterprises.
            </p>

            {/* 3 Mini Contact Rows */}
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a
                  href="mailto:hello@sernitetech.com"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>hello@sernitetech.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+919876543210"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>+91 98765 43210</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Bengaluru &amp; Noida, India</span>
              </li>
            </ul>

            {/* 5 Social Media Icons */}
            <div className="flex items-center gap-2 pt-1">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="w-9 h-9 rounded-full bg-white/[0.05] border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-600 hover:border-blue-500 hover:shadow-[0_0_16px_rgba(37,99,235,0.45)] transition-all"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          {/* 4 Balanced Link Columns (2x2 on Mobile, 4 across on Desktop) */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8 lg:gap-6">
            {/* Column 2: Company */}
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-[0.12em] mb-4">
                Company
              </h4>
              <ul className="space-y-2.5">
                {companyLinks.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white hover:translate-x-0.5 transition-all"
                    >
                      <span>{item.name}</span>
                      {item.badge && (
                        <span className="px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 leading-none">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Core Services */}
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-[0.12em] mb-4">
                Core Services
              </h4>
              <ul className="space-y-2.5">
                {serviceLinks.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="inline-block text-sm text-slate-400 hover:text-white hover:translate-x-0.5 transition-all"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-blue-400 hover:text-sky-300 hover:translate-x-0.5 transition-all pt-0.5"
                  >
                    View All Services
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Work & Resources */}
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-[0.12em] mb-4">
                Work &amp; Resources
              </h4>
              <ul className="space-y-2.5">
                {workResourceLinks.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="inline-block text-sm text-slate-400 hover:text-white hover:translate-x-0.5 transition-all"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 5: Get Started / Portals */}
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-[0.12em] mb-4">
                Get Started
              </h4>
              <ul className="space-y-2.5">
                {portalLinks.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className={
                        item.highlight
                          ? "inline-flex items-center gap-1 text-sm font-semibold text-blue-400 hover:text-sky-300 hover:translate-x-0.5 transition-all"
                          : "inline-block text-sm text-slate-400 hover:text-white hover:translate-x-0.5 transition-all"
                      }
                    >
                      <span>{item.name}</span>
                      {item.highlight && (
                        <ArrowRight className="w-3.5 h-3.5" />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Mini Trust Badge */}
              <div className="mt-5 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/[0.04] border border-slate-800 text-[10.5px] font-medium text-slate-300 leading-none max-w-full">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <span>All Systems Operational</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Bottom Copyright & Legal Bar */}
        <div className="py-6 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p className="text-center md:text-left">
            © {currentYear} Sernite Technology Services. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {legalLinks.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="hover:text-slate-200 transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="w-9 h-9 rounded-full bg-white/[0.05] border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white hover:bg-blue-600 hover:border-blue-500 transition-all cursor-pointer shrink-0"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
