import { useState, useEffect, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Calendar,
  Clock,
  Link2,
  Check,
  ThumbsUp,
  ThumbsDown,
  Lightbulb,
  BookOpen,
  Tag,
} from "lucide-react";

import finpulseImg from "../../assets/project-finpulse.jpg";
import kartnestImg from "../../assets/project-kartnest.jpg";
import medisyncImg from "../../assets/project-medisync.jpg";
import hero3dImg from "../../assets/hero-3d.jpg";
import aboutStudioImg from "../../assets/about-studio.jpg";
import contactHeroBg from "../../assets/contact-hero-bg.jpg";
import aboutHeroBg from "../../assets/about-hero-bg.jpg";
import serviceWebBg from "../../assets/service-web-bg.jpg";

/* -------------------------------------------------------------------------- */
/*                                 STATIC DATA                                */
/* -------------------------------------------------------------------------- */

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const articleDirectory = [
  {
    slug: "scaling-mern-apps-for-production",
    category: "Web Dev",
    title: "Scaling MERN Stack Apps From MVP to 100K+ Monthly Users",
    excerpt:
      "Practical patterns for indexing MongoDB queries, adding Redis caching, hardening JWT auth, and keeping React bundles fast as real traffic grows.",
    author: "Ankit Sharma",
    authorRole: "Founder & Tech Lead",
    authorInitials: "AS",
    authorBio:
      "Full-stack architect focused on scalable MERN platforms, cloud reliability, and helping product teams ship cleanly without premature complexity.",
    date: "Dec 20, 2026",
    readTime: "6 min read",
    image: finpulseImg,
    caption: "Clean telemetry dashboards help spot slow queries before users do.",
    tags: ["MERN", "MongoDB", "React", "Performance", "NodeJS"],
    takeaway:
      "Measure before you optimize. Nine times out of ten, a single missing MongoDB compound index or uncached list endpoint delivers far bigger gains than rewriting your stack.",
    sections: [
      {
        id: "diagnose-first",
        heading: "1. Diagnose Bottlenecks Before Re-Architecting",
        paragraphs: [
          "Early-stage products rarely break because Node.js is slow. They stumble because endpoints fetch unpaginated documents, run N+1 lookups, or return megabytes of unused JSON fields on every page load.",
          "Before spinning up extra servers, log p95 latency per route and turn on slow-query profiling in MongoDB. You will usually spot two or three routes driving over 80% of database CPU.",
        ],
        bullets: [
          "Always enforce pagination caps and field projections (.select()) on list endpoints.",
          "Add compound indexes matching your exact filter + sort order.",
          "Use .lean() on read-only Mongoose queries to skip heavy document hydration.",
        ],
      },
      {
        id: "cache-smartly",
        heading: "2. Introduce Lightweight Caching Where It Matters",
        paragraphs: [
          "Public pages like service catalogs, blogs, testimonials, and portfolio grids are read hundreds of times for every single write. Putting Redis or short-lived HTTP cache headers in front of them drops database load dramatically.",
          "Start with clear TTLs (for example 60–300 seconds) and explicit invalidation inside your Admin create/update/delete handlers so content updates stay snappy.",
        ],
        code: `// Simple Redis read-through cache helper\nexport async function getCached(key, ttlSec, loader) {\n  const hit = await redis.get(key);\n  if (hit) return JSON.parse(hit);\n  const fresh = await loader();\n  await redis.set(key, JSON.stringify(fresh), "EX", ttlSec);\n  return fresh;\n}`,
      },
      {
        id: "harden-auth",
        heading: "3. Harden Auth & Frontend Bundle Speed",
        paragraphs: [
          "Keep access tokens short-lived, verify role checks strictly on the server middleware, and validate every request payload before touching MongoDB. On the React side, split heavy admin routes using lazy imports so public visitors only download what they need.",
        ],
        bullets: [
          "Enforce role middleware (adminOnly) independently of UI route hiding.",
          "Compress images to WebP/optimized JPG and keep hero visuals eager-loaded.",
          "Monitor real-world Core Web Vitals on mid-range mobile devices.",
        ],
      },
    ],
  },
  {
    slug: "react-native-vs-flutter-2026",
    category: "Mobile Apps",
    title: "React Native vs Flutter: Choosing the Right Stack in 2026",
    excerpt:
      "An honest engineering comparison covering developer speed, UI polish, native SDK access, and long-term maintenance cost for startups.",
    author: "Vikram Nair",
    authorRole: "Mobile App Lead",
    authorInitials: "VN",
    authorBio:
      "Leads cross-platform Android & iOS engineering at Sernite, specializing in offline-first mobile apps and smooth native interactions.",
    date: "Dec 14, 2026",
    readTime: "5 min read",
    image: medisyncImg,
    caption: "Both frameworks deliver fluid 60 FPS experiences when structured cleanly.",
    tags: ["ReactNative", "Flutter", "Mobile", "Startups"],
    takeaway:
      "Pick React Native if your team already builds with React/TypeScript and shares web logic. Pick Flutter if you want tightly unified custom UI rendering across platforms from day one.",
    sections: [
      {
        id: "team-strengths",
        heading: "1. Start With Your Team's Existing Strengths",
        paragraphs: [
          "Most cross-platform failures stem from unfamiliar tooling rather than framework limits. Teams fluent in JavaScript and React move dramatically faster with React Native and Expo.",
          "Meanwhile, product teams seeking identical pixel rendering across Android, iOS, and desktop love Flutter's widget engine and crisp documentation.",
        ],
        bullets: [
          "React Native shines when sharing TypeScript types and validation with a MERN backend.",
          "Flutter excels when building expressive, brand-specific animations consistently.",
        ],
      },
      {
        id: "native-access",
        heading: "2. Native Modules & Performance Reality",
        paragraphs: [
          "Both ecosystems support modern architectures with fast native bridging, reliable payment SDKs (Razorpay, Stripe, UPI), push alerts, and biometric security. Test critical hardware integrations early in week one.",
        ],
      },
    ],
  },
  {
    slug: "practical-rag-assistants-without-hallucinations",
    category: "AI & ML",
    title: "Building Grounded RAG Assistants That Teams Actually Trust",
    excerpt:
      "Why chunking quality, source citations, and automated evaluation suites matter far more than flashy demo prompts in production AI.",
    author: "Tanvi Kulkarni",
    authorRole: "AI & Data Engineer",
    authorInitials: "TK",
    authorBio:
      "Designs retrieval pipelines, document extractors, and evaluated LLM APIs focused on measurable business accuracy.",
    date: "Dec 09, 2026",
    readTime: "7 min read",
    image: hero3dImg,
    caption: "Grounded citations turn AI answers from guesswork into verifiable tools.",
    tags: ["AI", "RAG", "LangChain", "FastAPI", "Python"],
    takeaway:
      "If users cannot click straight to the exact paragraph behind an AI answer, adoption stalls within a week. Always prioritize citations and clean chunk boundaries.",
    sections: [
      {
        id: "clean-ingestion",
        heading: "1. Clean Document Ingestion Beats Fancy Prompts",
        paragraphs: [
          "Dumping messy PDFs into a vector database produces noisy chunks that confuse retrieval. Preserve headings, tables, and page numbers during ingestion so every retrieved snippet carries real context.",
        ],
        bullets: [
          "Split documents along logical headings instead of blind character counts.",
          "Store department or role tags on every chunk for strict access scoping.",
        ],
      },
      {
        id: "evaluation",
        heading: "2. Build a 30-Question Regression Suite Early",
        paragraphs: [
          "Collect real questions from your support or ops team along with verified answers. Re-run this benchmark whenever you change prompts, models, or chunk sizes so accuracy never quietly regresses.",
        ],
      },
    ],
  },
  {
    slug: "trimming-aws-cloud-bills-safely",
    category: "Cloud & DevOps",
    title: "7 Simple Ways to Cut Your AWS Bill Without Slowing Deploys",
    excerpt:
      "Right-sizing idle instances, adding CDN caching, automating snapshots, and spotting surprise egress charges before invoices spike.",
    author: "Nidhi Rao",
    authorRole: "Cloud & AI Lead",
    authorInitials: "NR",
    authorBio:
      "Builds cost-aware AWS infrastructure, Docker workflows, and automated CI/CD pipelines built for calm releases.",
    date: "Dec 02, 2026",
    readTime: "5 min read",
    image: aboutHeroBg,
    caption: "Lean cloud setups balance auto-scaling resilience with predictable bills.",
    tags: ["AWS", "DevOps", "Docker", "Cloud", "CostControl"],
    takeaway:
      "Turning on budget alerts and shutting down forgotten staging environments routinely cuts 20–35% of monthly spend within the very first billing cycle.",
    sections: [
      {
        id: "audit-idle",
        heading: "1. Right-Size Staging & Idle Resources",
        paragraphs: [
          "Development databases and preview servers rarely need to stay running 24/7 at production specs. Schedule off-hour shutdowns and delete unattached storage volumes quarterly.",
        ],
        bullets: [
          "Enable Cloudflare or CloudFront in front of static bundles and media uploads.",
          "Expire old Docker images and temporary build artifacts automatically.",
          "Review NAT Gateway and cross-region data transfer lines monthly.",
        ],
      },
    ],
  },
  {
    slug: "designing-calm-saas-dashboards",
    category: "UI/UX",
    title: "Designing Calm, Scannable SaaS Dashboards Users Love",
    excerpt:
      "How spacing rhythm, restrained color palettes, and clear data hierarchy turn cluttered admin screens into tools teams open happily.",
    author: "Kabir Verma",
    authorRole: "UI/UX Design Lead",
    authorInitials: "KV",
    authorBio:
      "Crafts simple, intuitive web and mobile product interfaces backed by maintainable Figma design systems.",
    date: "Nov 26, 2026",
    readTime: "4 min read",
    image: contactHeroBg,
    caption: "Restrained palettes let real status cues and metrics stand out instantly.",
    tags: ["UIUX", "DesignSystems", "SaaS", "Figma"],
    takeaway:
      "Reserve bold accent colors strictly for primary actions and real alerts — when everything shouts on a dashboard, nothing feels urgent.",
    sections: [
      {
        id: "hierarchy",
        heading: "1. Group Information Around Decisions, Not Database Tables",
        paragraphs: [
          "Start every screen by asking what single decision a user needs to make first. Surface those 3–4 metrics clearly at the top and tuck secondary filters neatly behind compact controls.",
        ],
      },
    ],
  },
  {
    slug: "custom-software-vs-saas-guide",
    category: "Business & Startups",
    title: "Custom Software vs SaaS: When Should You Build Your Own?",
    excerpt:
      "A clear framework for founders weighing per-seat subscription costs, unique operational workflows, and long-term IP ownership.",
    author: "Meera Joshi",
    authorRole: "Head of Engineering",
    authorInitials: "MJ",
    authorBio:
      "Leads backend reliability, sprint delivery, and practical technology choices for growing organizations.",
    date: "Nov 18, 2026",
    readTime: "5 min read",
    image: aboutStudioImg,
    caption: "Build what differentiates your operations; buy standard commodity tools.",
    tags: ["Startups", "Software", "Strategy", "ERP"],
    takeaway:
      "If a SaaS product handles 90% of your workflow affordably, adopt it. Build custom software when per-seat fees soar or rigid tools force manual spreadsheet workarounds.",
    sections: [
      {
        id: "decision-rule",
        heading: "1. Separate Core Differentiators From Commodity Tasks",
        paragraphs: [
          "Payroll, email, and basic accounting rarely justify custom builds. By contrast, customer portals, specialized CRM pipelines, and multi-warehouse inventory rules often become massive competitive advantages when tailored.",
        ],
      },
    ],
  },
  {
    slug: "two-step-mobile-checkout-ecommerce",
    category: "Web Dev",
    title: "Why a 2-Step Mobile Checkout Lifts E-commerce Conversions",
    excerpt:
      "Lessons from rebuilding D2C storefronts — removing unnecessary fields, pre-filling addresses, and speeding up UPI payment flows.",
    author: "Rohan Desai",
    authorRole: "Senior Full-Stack Engineer",
    authorInitials: "RD",
    authorBio:
      "Builds high-speed React storefronts and API-first payment integrations across retail and SaaS.",
    date: "Nov 11, 2026",
    readTime: "4 min read",
    image: kartnestImg,
    caption: "Every removed field on a phone screen lowers checkout drop-off.",
    tags: ["Ecommerce", "Checkout", "Razorpay", "UX"],
    takeaway:
      "Show total price early, keep guest checkout smooth, and place UPI/preferred payment buttons clearly within thumb reach.",
    sections: [
      {
        id: "reduce-friction",
        heading: "1. Cut Optional Form Clutter",
        paragraphs: [
          "Autofill city/state from PIN codes, use crisp numeric keypads for phone inputs, and persist cart state gracefully if a payment redirect reloads the tab.",
        ],
      },
    ],
  },
  {
    slug: "offline-first-mobile-apps-guide",
    category: "Mobile Apps",
    title: "Offline-First Architecture Patterns for Field & Retail Apps",
    excerpt:
      "Using local caching, optimistic UI updates, and background sync queues so mobile users never lose work on spotty networks.",
    author: "Sneha Patel",
    authorRole: "Android & Flutter Engineer",
    authorInitials: "SP",
    authorBio:
      "Focuses on dependable Android and Flutter apps built for real-world connectivity conditions.",
    date: "Nov 04, 2026",
    readTime: "6 min read",
    image: medisyncImg,
    caption: "Reliable offline syncing builds immediate trust with field staff.",
    tags: ["Flutter", "Android", "OfflineFirst", "Mobile"],
    takeaway:
      "Write user actions to local storage first, show immediate confirmation, and sync deltas cleanly in the background with clear conflict handling.",
    sections: [
      {
        id: "sync-queue",
        heading: "1. Queue Mutations Safely With Idempotency Keys",
        paragraphs: [
          "Include unique client-generated IDs on queued requests so retries after flaky connections never create duplicate orders or double-submitted logs.",
        ],
      },
    ],
  },
  {
    slug: "github-actions-cicd-checklist",
    category: "Cloud & DevOps",
    title: "Our Zero-Stress GitHub Actions CI/CD Launch Checklist",
    excerpt:
      "Automated linting, build verification, environment secrets hygiene, and rollback steps we configure on every production repository.",
    author: "Nidhi Rao",
    authorRole: "Cloud & AI Lead",
    authorInitials: "NR",
    authorBio:
      "Builds cost-aware AWS infrastructure, Docker workflows, and automated CI/CD pipelines built for calm releases.",
    date: "Oct 27, 2026",
    readTime: "5 min read",
    image: serviceWebBg,
    caption: "Automated checks catch regressions long before Friday deploys.",
    tags: ["CICD", "GitHubActions", "DevOps", "Quality"],
    takeaway:
      "Every pull request should automatically run lint and production builds — turning deployments into calm, predictable habits.",
    sections: [
      {
        id: "pipeline-basics",
        heading: "1. Four Checks Every Repo Needs",
        paragraphs: [
          "Start lean: automated linter, unit tests on core logic, clean build artifact check, and protected main-branch merges with clear rollback tags.",
        ],
      },
    ],
  },
  {
    slug: "figma-design-tokens-handoff",
    category: "UI/UX",
    title: "Bridging Figma & Tailwind With Clean Design Tokens",
    excerpt:
      "Aligning typography scales, spacing rules, and semantic colors early so developer handoffs stay crisp and fast.",
    author: "Arjun Malhotra",
    authorRole: "Product Designer",
    authorInitials: "AM",
    authorBio:
      "Designs crisp, maintainable Figma component kits aligned directly with Tailwind CSS scales.",
    date: "Oct 19, 2026",
    readTime: "4 min read",
    image: contactHeroBg,
    caption: "Shared naming between designers and engineers cuts review time in half.",
    tags: ["Figma", "TailwindCSS", "DesignTokens", "UIUX"],
    takeaway:
      "Name tokens by purpose (surface, accent, border-muted) rather than raw hex values so future theme refinements stay effortless.",
    sections: [
      {
        id: "shared-language",
        heading: "1. Match Component States Early",
        paragraphs: [
          "Document empty, loading, error, and mobile states right beside happy-path frames so developers never have to guess during implementation.",
        ],
      },
    ],
  },
];

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
    <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

/* -------------------------------------------------------------------------- */
/*                           BLOG DETAILS COMPONENT                           */
/* -------------------------------------------------------------------------- */

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
  </svg>
);

const BlogDetails = () => {
  const { slug } = useParams();
  const [livePost, setLivePost] = useState(null);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const [feedbackState, setFeedbackState] = useState({ slug: "", value: null });

  const localIndex = articleDirectory.findIndex((a) => a.slug === slug);
  const fallbackArticle =
    localIndex >= 0 ? articleDirectory[localIndex] : articleDirectory[0];

  // Try fetching live article from MongoDB API when available
  useEffect(() => {
    let ignore = false;
    if (!slug) return undefined;
    axios
      .get(`${API_BASE_URL}/blogs/${slug}`)
      .then((res) => {
        const data = res.data?.blog || res.data;
        if (!ignore && data && data.title) {
          setLivePost({
            slug: data.slug || slug,
            category: data.category || "Web Dev",
            title: data.title,
            excerpt: data.excerpt || "",
            author: data.author || "Sernite Team",
            authorRole: data.authorRole || "Engineering Team",
            authorInitials: (data.author || "ST")
              .split(" ")
              .slice(0, 2)
              .map((s) => s[0]?.toUpperCase() || "")
              .join(""),
            authorBio:
              data.authorBio ||
              "Product engineers and designers sharing practical lessons from real builds.",
            date: data.createdAt
              ? new Date(data.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })
              : "Dec 2026",
            readTime: data.readTime || "5 min read",
            image: data.image || data.coverImage || finpulseImg,
            caption: data.caption || "",
            tags: Array.isArray(data.tags) ? data.tags : ["Engineering", "Guide"],
            takeaway:
              data.takeaway ||
              "Focus on clear architecture, measurable metrics, and iterative testing.",
            sections: Array.isArray(data.sections) && data.sections.length
              ? data.sections
              : [
                  {
                    id: "article-body",
                    heading: "Article Overview",
                    paragraphs: (data.content || data.excerpt || "")
                      .split(/\n{2,}/)
                      .filter(Boolean),
                  },
                ],
          });
        } else if (!ignore) {
          setLivePost(null);
        }
      })
      .catch(() => {
        if (!ignore) setLivePost(null);
      });
    return () => {
      ignore = true;
    };
  }, [slug]);

  const article = livePost && livePost.slug === slug ? livePost : fallbackArticle;
  const feedback = feedbackState.slug === article.slug ? feedbackState.value : null;

  // Reading progress bar listener
  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  // Prev / Next + Related Articles
  const navIdx = localIndex >= 0 ? localIndex : 0;
  const prevPost =
    navIdx > 0 ? articleDirectory[navIdx - 1] : articleDirectory[articleDirectory.length - 1];
  const nextPost =
    navIdx < articleDirectory.length - 1 ? articleDirectory[navIdx + 1] : articleDirectory[0];

  const relatedPosts = useMemo(() => {
    const sameCat = articleDirectory.filter(
      (a) => a.slug !== article.slug && a.category === article.category
    );
    const others = articleDirectory.filter(
      (a) => a.slug !== article.slug && a.category !== article.category
    );
    return [...sameCat, ...others].slice(0, 3);
  }, [article.slug, article.category]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      toast.success("Article link copied!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy link.");
    }
  };

  const shareUrl = encodeURIComponent(
    typeof window !== "undefined" ? window.location.href : ""
  );
  const shareTitle = encodeURIComponent(article.title);

  return (
    <div className="w-full bg-white text-slate-900">
      {/* Top Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-[72px] left-0 right-0 z-40 h-[3px] bg-slate-100/70"
      >
        <div
          className="h-full bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* 1. Article Header & Breadcrumb */}
      <section className="pt-10 pb-8 sm:pt-14 sm:pb-10 bg-white border-b border-slate-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <nav
            aria-label="Breadcrumb"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-[#F8FAFC] border border-slate-200/80 text-[11px] font-medium text-slate-600 mb-5"
          >
            <Link to="/" className="hover:text-blue-700 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <Link to="/blogs" className="hover:text-blue-700 transition-colors">
              Blog
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="text-slate-900 font-semibold">
              {article.category}
            </span>
          </nav>

          <div className="mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-bold uppercase tracking-wider">
              <BookOpen className="w-3 h-3" />
              {article.category}
            </span>
          </div>

          <h1
            className="text-2xl sm:text-4xl lg:text-[42px] font-bold text-slate-950 tracking-[-0.025em] leading-[1.16]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            {article.title}
          </h1>

          {/* Single Clean Meta Bar */}
          <div className="mt-7 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4 text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 text-white text-xs font-bold flex items-center justify-center shrink-0">
                {article.authorInitials}
              </div>
              <div>
                <p className="text-sm font-bold text-slate-950 leading-tight">
                  {article.author}{" "}
                  <span className="font-normal text-slate-500">
                    · {article.authorRole}
                  </span>
                </p>
                <p className="text-xs text-slate-500 flex flex-wrap items-center gap-2 mt-0.5">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    {article.date}
                  </span>
                  <span aria-hidden="true">•</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    {article.readTime}
                  </span>
                </p>
              </div>
            </div>

            {/* Share Buttons */}
            <div className="flex items-center gap-2">
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on LinkedIn"
                className="w-8 h-8 rounded-lg bg-[#F8FAFC] border border-slate-200/90 text-slate-600 hover:bg-blue-600 hover:border-blue-600 hover:text-white flex items-center justify-center transition-colors"
              >
                <LinkedInIcon />
              </a>
              <a
                href={`https://twitter.com/intent/tweet?text=${shareTitle}&url=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on X"
                className="w-8 h-8 rounded-lg bg-[#F8FAFC] border border-slate-200/90 text-slate-600 hover:bg-slate-900 hover:border-slate-900 hover:text-white flex items-center justify-center transition-colors"
              >
                <XIcon />
              </a>
              <button
                type="button"
                onClick={handleCopyLink}
                aria-label="Copy article link"
                className={`inline-flex items-center gap-1 px-2.5 h-8 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                  copied
                    ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                    : "bg-[#F8FAFC] border-slate-200/90 text-slate-600 hover:border-blue-200 hover:text-blue-700"
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    <Link2 className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Hero Cover Image */}
      <section className="py-8 sm:py-10 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <figure>
            <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-slate-100 shadow-[0_20px_50px_-28px_rgba(15,23,42,0.22)]">
              <img
                src={article.image}
                alt={article.title}
                className="w-full aspect-[16/9] object-cover object-center block"
              />
            </div>
            {article.caption && (
              <figcaption className="text-center text-xs text-slate-500 mt-3">
                {article.caption}
              </figcaption>
            )}
          </figure>
        </div>
      </section>

      {/* 3. Main 2-Column Editorial Reading Area */}
      <section className="py-6 sm:py-10 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Core Article Content (~70%) */}
            <article className="lg:col-span-8 space-y-8">
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium">
                {article.excerpt}
              </p>

              {/* Key Takeaway Callout Box */}
              <div className="rounded-2xl bg-blue-50/60 border border-blue-100 border-l-4 border-l-blue-600 p-5 sm:p-6">
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700 mb-2">
                  <Lightbulb className="w-4 h-4" />
                  Key Takeaway
                </p>
                <p className="text-[14.5px] sm:text-[15px] text-slate-800 leading-relaxed">
                  {article.takeaway}
                </p>
              </div>

              {/* Article Sections */}
              {article.sections.map((sec) => (
                <div key={sec.id} id={sec.id} className="scroll-mt-28 space-y-4">
                  <h2
                    className="text-xl sm:text-2xl font-bold text-slate-950 tracking-[-0.015em]"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {sec.heading}
                  </h2>

                  {sec.paragraphs?.map((p) => (
                    <p
                      key={p}
                      className="text-[15px] sm:text-[15.5px] text-slate-700 leading-[1.8]"
                    >
                      {p}
                    </p>
                  ))}

                  {sec.bullets && (
                    <ul className="space-y-2.5 pl-1 pt-1">
                      {sec.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-3 text-[14.5px] text-slate-700 leading-relaxed"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-2.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.code && (
                    <pre className="rounded-2xl bg-slate-950 text-slate-100 p-5 text-xs sm:text-[13px] leading-relaxed overflow-x-auto border border-slate-800">
                      <code>{sec.code}</code>
                    </pre>
                  )}
                </div>
              ))}

              {/* Tags Strip */}
              <div className="pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-slate-400 mr-1">
                  <Tag className="w-3.5 h-3.5" />
                  Tags:
                </span>
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-[#F8FAFC] border border-slate-200/90 text-xs font-semibold text-slate-700"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* 7. Mini Feedback Box */}
              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/85 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-semibold text-slate-800">
                  Was this article helpful?
                </p>
                {feedback ? (
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full">
                    {feedback === "yes"
                      ? "Glad it helped! Thanks for reading."
                      : "Thanks for the feedback — we'll keep improving!"}
                  </span>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setFeedbackState({ slug: article.slug, value: "yes" });
                        toast.success("Thanks for the feedback!");
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:border-blue-300 hover:text-blue-700 cursor-pointer"
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      Yes
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setFeedbackState({ slug: article.slug, value: "no" });
                        toast("Feedback noted — thank you!");
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:border-slate-300 cursor-pointer"
                    >
                      <ThumbsDown className="w-3.5 h-3.5" />
                      No
                    </button>
                  </div>
                )}
              </div>

              {/* 4. Author Bio Card */}
              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 p-6 flex flex-col sm:flex-row sm:items-center gap-5">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 text-white text-xl font-bold flex items-center justify-center shrink-0 shadow-md">
                  {article.authorInitials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-[10.5px] font-bold uppercase tracking-wider text-blue-700 mb-0.5">
                        Written By
                      </p>
                      <h3 className="text-lg font-bold text-slate-950">
                        {article.author}{" "}
                        <span className="text-xs font-semibold text-slate-500 ml-1">
                          · {article.authorRole}
                        </span>
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href="#"
                        aria-label={`${article.author} LinkedIn`}
                        className="w-8 h-8 rounded-lg bg-white border border-slate-200/90 text-slate-600 hover:bg-blue-600 hover:border-blue-600 hover:text-white flex items-center justify-center transition-colors"
                      >
                        <LinkedInIcon />
                      </a>
                      <a
                        href="#"
                        aria-label={`${article.author} GitHub`}
                        className="w-8 h-8 rounded-lg bg-white border border-slate-200/90 text-slate-600 hover:bg-slate-900 hover:border-slate-900 hover:text-white flex items-center justify-center transition-colors"
                      >
                        <GitHubIcon />
                      </a>
                    </div>
                  </div>
                  <p className="mt-1.5 text-[13.5px] text-slate-600 leading-relaxed">
                    {article.authorBio}
                  </p>
                </div>
              </div>

              {/* 5. Previous / Next Article Navigation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <Link
                  to={`/blogs/${prevPost.slug}`}
                  className="group rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 p-4 sm:p-5 transition-all"
                >
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 group-hover:text-blue-700 mb-1.5">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Previous Article
                  </span>
                  <p className="text-sm font-bold text-slate-900 group-hover:text-blue-700 line-clamp-2 leading-snug">
                    {prevPost.title}
                  </p>
                </Link>

                <Link
                  to={`/blogs/${nextPost.slug}`}
                  className="group rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 p-4 sm:p-5 sm:text-right transition-all"
                >
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 group-hover:text-blue-700 mb-1.5">
                    Next Article
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  <p className="text-sm font-bold text-slate-900 group-hover:text-blue-700 line-clamp-2 leading-snug">
                    {nextPost.title}
                  </p>
                </Link>
              </div>
            </article>

            {/* Right Sticky Sidebar (~30%) */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
              {/* Table of Contents */}
              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 p-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-3">
                  On This Page
                </p>
                <nav className="space-y-2">
                  {article.sections.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="block text-[13px] font-semibold text-slate-700 hover:text-blue-700 pl-3 border-l-2 border-slate-200 hover:border-blue-600 transition-colors leading-snug py-0.5"
                    >
                      {sec.heading}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Mini CTA Card */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-700 via-blue-600 to-sky-600 text-white p-6 shadow-[0_18px_36px_-18px_rgba(37,99,235,0.5)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full bg-white/15 blur-2xl"
                />
                <div className="relative z-10">
                  <p className="text-[10.5px] font-bold uppercase tracking-wider text-blue-100 mb-2">
                    Need Engineering Help?
                  </p>
                  <h3
                    className="text-lg font-bold text-white leading-snug"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    Need help with {article.category}?
                  </h3>
                  <p className="text-xs text-blue-100 mt-1.5 leading-relaxed">
                    Talk with Sernite&apos;s leads and get a tailored roadmap
                    within 24 hours.
                  </p>
                  <Link
                    to="/request-quote"
                    className="mt-4 w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-blue-700 bg-white hover:bg-blue-50 transition-colors"
                  >
                    Request a Quote
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 6. Related Articles Grid */}
      <section className="py-14 sm:py-16 bg-[#F8FAFC] border-y border-slate-200/80 mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-blue-700 mb-1">
                Keep Reading
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Related Articles
              </h2>
            </div>
            <Link
              to="/blogs"
              className="self-start sm:self-auto inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
            >
              View all blogs
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedPosts.map((rp) => (
              <Link
                key={rp.slug}
                to={`/blogs/${rp.slug}`}
                className="group rounded-2xl bg-white border border-slate-200/90 overflow-hidden hover:border-blue-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_-20px_rgba(37,99,235,0.22)] transition-all flex flex-col"
              >
                <div className="p-2.5 pb-0">
                  <div className="relative overflow-hidden rounded-xl bg-slate-100">
                    <img
                      src={rp.image}
                      alt={rp.title}
                      className="w-full aspect-[16/10] object-cover object-center block group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-lg text-[10.5px] font-bold bg-white/95 text-blue-700 shadow-xs">
                      {rp.category}
                    </span>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <h3 className="text-[15.5px] font-bold text-slate-950 group-hover:text-blue-700 transition-colors leading-snug line-clamp-2">
                    {rp.title}
                  </h3>
                  <p className="mt-3 text-xs font-medium text-slate-500 flex items-center gap-2">
                    <span>{rp.date}</span>
                    <span aria-hidden="true">•</span>
                    <span>{rp.readTime}</span>
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Bottom Dark-Slate CTA Banner */}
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
                Sernite Engineering
              </span>
              <h2
                className="text-2xl sm:text-4xl font-bold text-white tracking-[-0.02em] leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Turning ideas into scalable digital products.
              </h2>
              <p className="mt-3 text-sm sm:text-[15.5px] text-slate-300 leading-relaxed">
                Ready to move from reading to shipping? Talk to our team today.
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
                  to="/blogs"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-white/10 hover:bg-white/18 border border-white/20 transition-colors"
                >
                  Back to All Blogs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogDetails;
