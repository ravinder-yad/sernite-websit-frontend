import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import {
  ArrowRight,
  ChevronRight,
  Search,
  X,
  Calendar,
  Clock,
  BookOpen,
  Sparkles,
  Mail,
  CheckCircle2,
  RotateCcw,
  Plus,
} from "lucide-react";

import heroBg from "../../assets/service-web-bg.jpg";
import finpulseImg from "../../assets/project-finpulse.jpg";
import kartnestImg from "../../assets/project-kartnest.jpg";
import medisyncImg from "../../assets/project-medisync.jpg";
import hero3dImg from "../../assets/hero-3d.jpg";
import aboutStudioImg from "../../assets/about-studio.jpg";
import contactHeroBg from "../../assets/contact-hero-bg.jpg";
import aboutHeroBg from "../../assets/about-hero-bg.jpg";

/* -------------------------------------------------------------------------- */
/*                                 STATIC DATA                                */
/* -------------------------------------------------------------------------- */

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const categories = [
  "All",
  "Web Dev",
  "Mobile Apps",
  "AI & ML",
  "Cloud & DevOps",
  "UI/UX",
  "Business & Startups",
];

const fallbackBlogs = [
  {
    _id: "blog-1",
    slug: "scaling-mern-apps-for-production",
    featured: true,
    category: "Web Dev",
    title: "Scaling MERN Stack Apps From MVP to 100K+ Monthly Users",
    excerpt:
      "Practical patterns for indexing MongoDB queries, adding Redis caching, hardening JWT auth, and keeping React bundles fast as real traffic grows.",
    author: "Ankit Sharma",
    authorInitials: "AS",
    date: "Dec 20, 2026",
    readTime: "6 min read",
    image: finpulseImg,
  },
  {
    _id: "blog-2",
    slug: "react-native-vs-flutter-2026",
    category: "Mobile Apps",
    title: "React Native vs Flutter: Choosing the Right Stack in 2026",
    excerpt:
      "An honest engineering comparison covering developer speed, UI polish, native SDK access, and long-term maintenance cost for startups.",
    author: "Vikram Nair",
    authorInitials: "VN",
    date: "Dec 14, 2026",
    readTime: "5 min read",
    image: medisyncImg,
  },
  {
    _id: "blog-3",
    slug: "practical-rag-assistants-without-hallucinations",
    category: "AI & ML",
    title: "Building Grounded RAG Assistants That Teams Actually Trust",
    excerpt:
      "Why chunking quality, source citations, and automated evaluation suites matter far more than flashy demo prompts in production AI.",
    author: "Tanvi Kulkarni",
    authorInitials: "TK",
    date: "Dec 09, 2026",
    readTime: "7 min read",
    image: hero3dImg,
  },
  {
    _id: "blog-4",
    slug: "trimming-aws-cloud-bills-safely",
    category: "Cloud & DevOps",
    title: "7 Simple Ways to Cut Your AWS Bill Without Slowing Deploys",
    excerpt:
      "Right-sizing idle instances, adding CDN caching, automating snapshots, and spotting surprise egress charges before invoices spike.",
    author: "Nidhi Rao",
    authorInitials: "NR",
    date: "Dec 02, 2026",
    readTime: "5 min read",
    image: aboutHeroBg,
  },
  {
    _id: "blog-5",
    slug: "designing-calm-saas-dashboards",
    category: "UI/UX",
    title: "Designing Calm, Scannable SaaS Dashboards Users Love",
    excerpt:
      "How spacing rhythm, restrained color palettes, and clear data hierarchy turn cluttered admin screens into tools teams open happily.",
    author: "Kabir Verma",
    authorInitials: "KV",
    date: "Nov 26, 2026",
    readTime: "4 min read",
    image: contactHeroBg,
  },
  {
    _id: "blog-6",
    slug: "custom-software-vs-saas-guide",
    category: "Business & Startups",
    title: "Custom Software vs SaaS: When Should You Build Your Own?",
    excerpt:
      "A clear framework for founders weighing per-seat subscription costs, unique operational workflows, and long-term IP ownership.",
    author: "Meera Joshi",
    authorInitials: "MJ",
    date: "Nov 18, 2026",
    readTime: "5 min read",
    image: aboutStudioImg,
  },
  {
    _id: "blog-7",
    slug: "two-step-mobile-checkout-ecommerce",
    category: "Web Dev",
    title: "Why a 2-Step Mobile Checkout Lifts E-commerce Conversions",
    excerpt:
      "Lessons from rebuilding D2C storefronts — removing unnecessary fields, pre-filling addresses, and speeding up UPI payment flows.",
    author: "Rohan Desai",
    authorInitials: "RD",
    date: "Nov 11, 2026",
    readTime: "4 min read",
    image: kartnestImg,
  },
  {
    _id: "blog-8",
    slug: "offline-first-mobile-apps-guide",
    category: "Mobile Apps",
    title: "Offline-First Architecture Patterns for Field & Retail Apps",
    excerpt:
      "Using local caching, optimistic UI updates, and background sync queues so mobile users never lose work on spotty networks.",
    author: "Sneha Patel",
    authorInitials: "SP",
    date: "Nov 04, 2026",
    readTime: "6 min read",
    image: medisyncImg,
  },
  {
    _id: "blog-9",
    slug: "github-actions-cicd-checklist",
    category: "Cloud & DevOps",
    title: "Our Zero-Stress GitHub Actions CI/CD Launch Checklist",
    excerpt:
      "Automated linting, build verification, environment secrets hygiene, and rollback steps we configure on every production repository.",
    author: "Nidhi Rao",
    authorInitials: "NR",
    date: "Oct 27, 2026",
    readTime: "5 min read",
    image: heroBg,
  },
  {
    _id: "blog-10",
    slug: "figma-design-tokens-handoff",
    category: "UI/UX",
    title: "Bridging Figma & Tailwind With Clean Design Tokens",
    excerpt:
      "Aligning typography scales, spacing rules, and semantic colors early so developer handoffs stay crisp and fast.",
    author: "Arjun Malhotra",
    authorInitials: "AM",
    date: "Oct 19, 2026",
    readTime: "4 min read",
    image: contactHeroBg,
  },
];

const getInitials = (name = "Sernite Team") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");

const formatDate = (raw) => {
  if (!raw) return "Dec 2026";
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return String(raw);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

/* -------------------------------------------------------------------------- */
/*                           BLOG LISTING COMPONENT                           */
/* -------------------------------------------------------------------------- */

const BlogListing = () => {
  const [blogs, setBlogs] = useState(fallbackBlogs);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(6);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  // Pull live published blogs from MongoDB when backend is running
  useEffect(() => {
    let ignore = false;
    axios
      .get(`${API_BASE_URL}/blogs`)
      .then((res) => {
        const list = Array.isArray(res.data)
          ? res.data
          : Array.isArray(res.data?.blogs)
            ? res.data.blogs
            : [];
        if (!ignore && list.length > 0) {
          const normalized = list.map((b, idx) => ({
            _id: b._id || `blog-${idx}`,
            slug: b.slug || b._id || `post-${idx}`,
            featured: Boolean(b.isFeatured || b.featured || idx === 0),
            category: b.category || "Web Dev",
            title: b.title || "Untitled Article",
            excerpt: b.excerpt || b.summary || (b.content || "").slice(0, 145),
            author: b.author || "Sernite Team",
            authorInitials: getInitials(b.author || "Sernite Team"),
            date: formatDate(b.createdAt || b.date),
            readTime: b.readTime || "5 min read",
            image: b.image || b.coverImage || finpulseImg,
          }));
          setBlogs(normalized);
        }
      })
      .catch(() => {
        // Keep curated fallback articles when backend isn't running
      });
    return () => {
      ignore = true;
    };
  }, []);

  const filteredBlogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return blogs.filter((post) => {
      const catMatch =
        activeCategory === "All" ||
        post.category.toLowerCase() === activeCategory.toLowerCase();
      if (!catMatch) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q)
      );
    });
  }, [blogs, activeCategory, searchQuery]);

  const showFeatured =
    activeCategory === "All" &&
    searchQuery.trim() === "" &&
    filteredBlogs.length > 0;

  const featuredPost = showFeatured
    ? filteredBlogs.find((b) => b.featured) || filteredBlogs[0]
    : null;

  const gridPool = showFeatured
    ? filteredBlogs.filter((b) => b._id !== featuredPost._id)
    : filteredBlogs;

  const displayedPosts = gridPool.slice(0, visibleCount);
  const hasMore = gridPool.length > visibleCount;

  const resetFilters = () => {
    setActiveCategory("All");
    setSearchQuery("");
    setVisibleCount(6);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(newsletterEmail.trim())) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setSubscribed(true);
    toast.success("Subscribed! Welcome to Sernite insights.");
    setNewsletterEmail("");
  };

  return (
    <div className="w-full bg-white text-slate-900">
      {/* 1. Centered 380px Page Hero Banner */}
      <section className="relative overflow-hidden border-b border-slate-200/80 min-h-[320px] sm:min-h-[350px] lg:h-[380px] flex items-center justify-center">
        <img
          src={heroBg}
          alt="Sernite bright modern studio desk"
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
              <span className="text-slate-900 font-semibold">Blog</span>
            </nav>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50/95 backdrop-blur-sm border border-blue-200/80 text-blue-700 text-[10px] font-semibold uppercase tracking-[0.08em]">
              <BookOpen className="w-3 h-3 text-blue-600" />
              Insights &amp; Articles
            </span>
          </div>

          <h1
            className="text-2xl sm:text-4xl lg:text-[44px] font-bold text-slate-950 tracking-[-0.02em] leading-[1.15]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Tech Insights, Guides &amp;{" "}
            <span className="relative inline-block text-blue-700">
              Engineering Stories.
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
            Practical notes from our engineering and design team on Web
            Development, Mobile Apps, Cloud, AI/ML, and building scalable
            software.
          </p>
        </div>
      </section>

      {/* 2. Search & Category Filter Bar */}
      <section className="sticky top-[72px] z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(6);
                }}
                placeholder="Search articles by keyword..."
                aria-label="Search blog articles"
                className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200/90 pl-9 pr-8 py-2 text-xs sm:text-[13px] text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
              {categories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setActiveCategory(cat);
                      setVisibleCount(6);
                    }}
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
          </div>
        </div>
      </section>

      {/* 3. Featured Blog Post + 4. Main Blog Grid + 5. Load More */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* 3. Featured Article Spotlight */}
          {featuredPost && (
            <Link
              to={`/blogs/${featuredPost.slug}`}
              className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#F8FAFC] via-white to-blue-50/40 border border-slate-200/90 hover:border-blue-300 hover:shadow-[0_24px_50px_-26px_rgba(37,99,235,0.28)] transition-all duration-200 grid grid-cols-1 lg:grid-cols-12 items-stretch mb-12"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 z-10"
              />

              {/* Left Image */}
              <div className="lg:col-span-6 p-3 sm:p-4 lg:p-5">
                <div className="relative h-full overflow-hidden rounded-2xl bg-slate-100 border border-slate-200/80">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full aspect-[16/9] lg:aspect-auto lg:min-h-[300px] object-cover object-center block group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-600 text-white text-[10.5px] font-bold uppercase tracking-wider shadow-sm">
                    <Sparkles className="w-3 h-3" />
                    Featured Article
                  </span>
                </div>
              </div>

              {/* Right Content */}
              <div className="lg:col-span-6 p-6 sm:p-8 lg:pl-4 flex flex-col justify-between">
                <div>
                  <span className="inline-block px-2.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[10.5px] font-bold uppercase tracking-wider mb-3.5">
                    {featuredPost.category}
                  </span>

                  <h2
                    className="text-2xl sm:text-[30px] font-bold text-slate-950 tracking-[-0.02em] leading-snug group-hover:text-blue-700 transition-colors"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {featuredPost.title}
                  </h2>

                  <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {featuredPost.authorInitials}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-950 leading-tight">
                        {featuredPost.author}
                      </p>
                      <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5">
                        <span>{featuredPost.date}</span>
                        <span aria-hidden="true">•</span>
                        <span>{featuredPost.readTime}</span>
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 group-hover:bg-blue-700 shadow-[0_8px_20px_-8px_rgba(37,99,235,0.6)] transition-colors">
                    Read Full Article
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </Link>
          )}

          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-blue-700 mb-1">
                {showFeatured ? "Latest Posts" : activeCategory}
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {showFeatured
                  ? "Fresh Engineering Articles"
                  : `Showing ${filteredBlogs.length} ${
                      filteredBlogs.length === 1 ? "Article" : "Articles"
                    }`}
              </h2>
            </div>

            {(activeCategory !== "All" || searchQuery) && (
              <button
                type="button"
                onClick={resetFilters}
                className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 bg-[#F8FAFC] border border-slate-200 hover:text-blue-700 hover:border-blue-200 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Filters
              </button>
            )}
          </div>

          {/* 4. 3-Column Blog Grid */}
          {displayedPosts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {displayedPosts.map((post) => (
                  <article
                    key={post._id}
                    className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_-20px_rgba(37,99,235,0.22)] transition-all duration-200 flex flex-col"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-600 to-sky-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 z-10"
                    />

                    {/* Inset Cover Image (16:10) */}
                    <Link to={`/blogs/${post.slug}`} className="p-2.5 pb-0 block">
                      <div className="relative overflow-hidden rounded-xl bg-slate-100 border border-slate-100">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full aspect-[16/10] object-cover object-center block group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg text-[10.5px] font-bold bg-white/95 backdrop-blur-md text-blue-700 border border-white/80 shadow-xs">
                          {post.category}
                        </span>
                      </div>
                    </Link>

                    {/* Body */}
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2.5 text-[11.5px] font-medium text-slate-500 mb-2.5">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-slate-400" />
                            {post.date}
                          </span>
                          <span aria-hidden="true">•</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-slate-400" />
                            {post.readTime}
                          </span>
                        </div>

                        <Link to={`/blogs/${post.slug}`}>
                          <h3 className="text-[17px] font-bold text-slate-950 group-hover:text-blue-700 transition-colors leading-snug line-clamp-2">
                            {post.title}
                          </h3>
                        </Link>

                        <p className="mt-2 text-[13.5px] text-slate-600 leading-relaxed line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>

                      {/* Footer */}
                      <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="w-7 h-7 rounded-lg bg-blue-50 border border-blue-100 text-blue-700 text-[10px] font-bold flex items-center justify-center shrink-0">
                            {post.authorInitials}
                          </span>
                          <span className="text-xs font-semibold text-slate-700 truncate">
                            {post.author}
                          </span>
                        </div>

                        <Link
                          to={`/blogs/${post.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:text-blue-800 shrink-0"
                        >
                          Read More
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* 5. Load More / Article Count */}
              <div className="mt-10 flex flex-col items-center gap-3">
                <p className="text-xs font-medium text-slate-500">
                  Showing {displayedPosts.length} of {gridPool.length} articles
                </p>
                {hasMore && (
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 6)}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-blue-700 bg-[#F8FAFC] border border-slate-200 hover:bg-blue-50 hover:border-blue-300 transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Load More Articles
                  </button>
                )}
              </div>
            </>
          ) : (
            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 py-14 px-6 text-center">
              <p className="text-base font-bold text-slate-900">
                No articles match &ldquo;{searchQuery || activeCategory}&rdquo;
              </p>
              <p className="text-sm text-slate-600 mt-1">
                Try searching a different keyword or switching categories.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Show All Articles
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 6. Newsletter Subscribe Strip */}
      <section className="py-12 sm:py-14 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-white border border-slate-200/90 px-6 py-8 sm:px-10 sm:py-10 shadow-[0_16px_38px_-26px_rgba(37,99,235,0.24)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <span
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-blue-600/25 rounded-tl-lg"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-blue-600/25 rounded-br-lg"
            />

            <div className="max-w-md relative z-10">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-[10.5px] font-bold uppercase tracking-wider text-blue-700 mb-2.5">
                <Mail className="w-3 h-3" />
                Weekly Digest
              </span>
              <h2
                className="text-xl sm:text-2xl font-bold text-slate-950 leading-snug"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Stay updated with our latest tech guides and tutorials
              </h2>
              <p className="text-xs sm:text-[13.5px] text-slate-600 mt-1">
                One clean email when we publish something worth reading — no
                spam, unsubscribe anytime.
              </p>
            </div>

            <div className="w-full lg:w-auto lg:min-w-[360px] relative z-10">
              {subscribed ? (
                <div className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-sm font-semibold text-emerald-800 w-full justify-center">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  You&apos;re subscribed — thanks for joining!
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row gap-2.5"
                >
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="you@company.com"
                    aria-label="Email address for newsletter"
                    required
                    className="flex-1 rounded-xl bg-[#F8FAFC] border border-slate-200/90 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-[0_8px_20px_-8px_rgba(37,99,235,0.6)] transition-all cursor-pointer shrink-0"
                  >
                    Subscribe
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Bottom Dark-Slate CTA Banner */}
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
                Work With Sernite
              </span>
              <h2
                className="text-2xl sm:text-4xl font-bold text-white tracking-[-0.02em] leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Need help building your next tech project?
              </h2>
              <p className="mt-3 text-sm sm:text-[15.5px] text-slate-300 leading-relaxed">
                Turn what you&apos;ve been reading into a fast, scalable product
                with our engineering team.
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
                  to="/services"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-white/10 hover:bg-white/18 border border-white/20 transition-colors"
                >
                  Explore Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogListing;
