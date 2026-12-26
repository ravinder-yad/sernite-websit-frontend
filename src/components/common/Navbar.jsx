import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Code2,
  Smartphone,
  Cloud,
  Brain,
  Palette,
  ShoppingCart,
  Database,
  Layers,
  Globe,
  TabletSmartphone,
  MonitorSmartphone,
  Sparkles,
  Building2,
  Users,
  Briefcase,
  MessageSquareQuote,
  HelpCircle,
  FolderKanban,
  FileBarChart2,
  Rocket,
  LayoutDashboard,
  ShieldCheck,
  LogOut,
} from "lucide-react";

const webAppServices = [
  {
    name: "Web Development",
    desc: "Fast, scalable modern web apps",
    path: "/services/web-development",
    icon: Globe,
  },
  {
    name: "Software Development",
    desc: "Custom enterprise software systems",
    path: "/services/software-development",
    icon: Code2,
  },
  {
    name: "Mobile App Development",
    desc: "Cross-platform mobile experiences",
    path: "/services/mobile-app-development",
    icon: Smartphone,
  },
  {
    name: "Android App Development",
    desc: "Native Kotlin & Android solutions",
    path: "/services/android-app-development",
    icon: TabletSmartphone,
  },
  {
    name: "iOS App Development",
    desc: "Native Swift apps for Apple devices",
    path: "/services/ios-app-development",
    icon: MonitorSmartphone,
  },
];

const techEnterpriseServices = [
  {
    name: "Cloud Computing",
    desc: "AWS, Azure & DevOps architecture",
    path: "/services/cloud-computing",
    icon: Cloud,
  },
  {
    name: "AI & Machine Learning",
    desc: "Intelligent automation & analytics",
    path: "/services/ai-machine-learning",
    icon: Brain,
  },
  {
    name: "UI/UX Design",
    desc: "Human-centered product interfaces",
    path: "/services/ui-ux-design",
    icon: Palette,
  },
  {
    name: "E-commerce Development",
    desc: "High-converting online storefronts",
    path: "/services/ecommerce-development",
    icon: ShoppingCart,
  },
  {
    name: "Custom CRM & ERP",
    desc: "Tailored business operations tools",
    path: "/services/crm-erp-development",
    icon: Database,
  },
];

const allServicesLinks = [...webAppServices, ...techEnterpriseServices];

const companyLinks = [
  { name: "About Us", desc: "Our mission & story", path: "/about", icon: Building2 },
  { name: "Our Team", desc: "Meet the experts", path: "/team", icon: Users },
  { name: "Industries We Serve", desc: "Sectors we transform", path: "/industries", icon: Layers },
  { name: "Careers", desc: "Join our growing team", path: "/careers", icon: Briefcase },
  { name: "Testimonials", desc: "Client success stories", path: "/testimonials", icon: MessageSquareQuote },
  { name: "FAQs", desc: "Quick answers", path: "/faqs", icon: HelpCircle },
];

const workLinks = [
  { name: "Our Portfolio", desc: "Selected product launches", path: "/portfolio", icon: FolderKanban },
  { name: "Case Studies", desc: "Deep-dive impact reports", path: "/case-studies", icon: FileBarChart2 },
  { name: "Our Projects", desc: "Live client builds", path: "/projects", icon: Rocket },
];

const Navbar = () => {
  const [desktopMenu, setDesktopMenu] = useState({
    name: null,
    pinned: false,
    path: "",
  });
  const [mobileDrawer, setMobileDrawer] = useState({
    open: false,
    accordion: null,
    path: "",
  });
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin, logout } = useAuth();
  const headerRef = useRef(null);
  const closeTimerRef = useRef(null);

  const handleLogout = () => {
    logout();
    closeDesktop();
    closeMobile();
    navigate("/login");
  };

  const desktopDropdown =
    desktopMenu.path === location.pathname ? desktopMenu.name : null;
  const mobileOpen =
    mobileDrawer.open && mobileDrawer.path === location.pathname;
  const mobileAccordion = mobileOpen ? mobileDrawer.accordion : null;

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const closeDesktop = () => {
    clearCloseTimer();
    setDesktopMenu({ name: null, pinned: false, path: "" });
  };

  const handleMouseEnterMenu = (name) => {
    clearCloseTimer();
    setDesktopMenu((prev) => {
      const keepPinned =
        prev.path === location.pathname && prev.name === name && prev.pinned;
      return { name, pinned: keepPinned, path: location.pathname };
    });
  };

  const handleMouseLeaveMenu = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setDesktopMenu((prev) =>
        prev.pinned ? prev : { name: null, pinned: false, path: "" }
      );
    }, 150);
  };

  const handleToggleMenuClick = (name) => {
    clearCloseTimer();
    setDesktopMenu((prev) => {
      const isSamePath = prev.path === location.pathname;
      const isSameOpen = isSamePath && prev.name === name;
      if (isSameOpen && !prev.pinned) {
        return { name, pinned: true, path: location.pathname };
      }
      if (isSameOpen && prev.pinned) {
        return { name: null, pinned: false, path: "" };
      }
      return { name, pinned: true, path: location.pathname };
    });
  };

  const toggleMobileOpen = () => {
    setMobileDrawer((prev) => {
      const currentlyOpen = prev.open && prev.path === location.pathname;
      return {
        open: !currentlyOpen,
        accordion: null,
        path: location.pathname,
      };
    });
  };

  const closeMobile = () => {
    setMobileDrawer({ open: false, accordion: null, path: "" });
  };

  const toggleMobileAccordion = (name) => {
    setMobileDrawer((prev) => ({
      open: true,
      accordion:
        prev.path === location.pathname && prev.accordion === name ? null : name,
      path: location.pathname,
    }));
  };

  const isServiceActive = location.pathname.startsWith("/services");
  const isCompanyActive = companyLinks.some(
    (item) => location.pathname === item.path
  );
  const isWorkActive = workLinks.some((item) => location.pathname === item.path);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  useEffect(() => {
    return () => clearCloseTimer();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        clearCloseTimer();
        setDesktopMenu({ name: null, pinned: false, path: "" });
        setMobileDrawer({ open: false, accordion: null, path: "" });
      }
    };

    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        clearCloseTimer();
        setDesktopMenu({ name: null, pinned: false, path: "" });
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navLinkClass = (isActive, isOpen = false) =>
    `relative px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1 cursor-pointer ${
      isOpen
        ? "text-blue-700 bg-blue-50/80"
        : isActive
          ? "text-blue-700"
          : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
    }`;

  const activeIndicator = (isActive, isOpen = false) => (
    <span
      className={`pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-blue-600 transition-all duration-200 ${
        isActive && !isOpen ? "opacity-100 scale-100" : "opacity-0 scale-50"
      }`}
    />
  );

  const renderServiceItem = (item) => {
    const Icon = item.icon;
    const active = location.pathname === item.path;
    return (
      <Link
        key={item.path}
        to={item.path}
        onClick={closeDesktop}
        className={`flex items-center gap-3.5 p-2.5 rounded-xl transition-all duration-150 group/item ${
          active
            ? "bg-blue-50 ring-1 ring-blue-100"
            : "hover:bg-slate-50"
        }`}
      >
        <div
          className={`w-10 h-10 rounded-xl shrink-0 flex items-center justify-center transition-all duration-150 ${
            active
              ? "bg-blue-600 text-white shadow-sm shadow-blue-200"
              : "bg-slate-100 text-slate-600 group-hover/item:bg-blue-600 group-hover/item:text-white group-hover/item:shadow-sm"
          }`}
        >
          <Icon className="w-[18px] h-[18px]" />
        </div>
        <div className="min-w-0 flex-1">
          <p
            className={`text-sm font-semibold leading-snug transition-colors ${
              active
                ? "text-blue-700"
                : "text-slate-900 group-hover/item:text-blue-700"
            }`}
          >
            {item.name}
          </p>
          <p className="text-xs text-slate-500 mt-0.5 truncate">{item.desc}</p>
        </div>
      </Link>
    );
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled || desktopDropdown
            ? "bg-white/95 backdrop-blur-md shadow-[0_6px_24px_-12px_rgba(15,23,42,0.1)] border-b border-slate-200/80"
            : "bg-white border-b border-slate-100"
        }`}
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[72px]">
            {/* Left — Brand Logo */}
            <Link
              to="/"
              onClick={closeDesktop}
              className="flex items-center gap-2.5 group shrink-0"
            >
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-200/80 group-hover:scale-105 transition-transform duration-200">
                <Layers className="w-5 h-5" />
              </div>
              <div className="leading-none">
                <span
                  className="text-[19px] font-bold tracking-tight text-slate-950 block"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  SERNITE<span className="text-blue-600">.</span>
                </span>
                <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-500 block mt-0.5">
                  Technology Services
                </span>
              </div>
            </Link>

            {/* Center — Desktop Navigation (6 clean items) */}
            <nav
              className="hidden lg:flex items-center gap-1"
              aria-label="Main navigation"
            >
              <Link
                to="/"
                onClick={closeDesktop}
                className={navLinkClass(location.pathname === "/")}
              >
                Home
                {activeIndicator(location.pathname === "/")}
              </Link>

              {/* Services Trigger */}
              <div
                onMouseEnter={() => handleMouseEnterMenu("services")}
                onMouseLeave={handleMouseLeaveMenu}
              >
                <button
                  type="button"
                  onClick={() => handleToggleMenuClick("services")}
                  aria-expanded={desktopDropdown === "services"}
                  className={navLinkClass(
                    isServiceActive,
                    desktopDropdown === "services"
                  )}
                >
                  Services
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      desktopDropdown === "services"
                        ? "rotate-180 text-blue-600"
                        : ""
                    }`}
                  />
                  {activeIndicator(
                    isServiceActive,
                    desktopDropdown === "services"
                  )}
                </button>
              </div>

              {/* Company Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnterMenu("company")}
                onMouseLeave={handleMouseLeaveMenu}
              >
                <button
                  type="button"
                  onClick={() => handleToggleMenuClick("company")}
                  aria-expanded={desktopDropdown === "company"}
                  className={navLinkClass(
                    isCompanyActive,
                    desktopDropdown === "company"
                  )}
                >
                  Company
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      desktopDropdown === "company"
                        ? "rotate-180 text-blue-600"
                        : ""
                    }`}
                  />
                  {activeIndicator(
                    isCompanyActive,
                    desktopDropdown === "company"
                  )}
                </button>

                <div
                  className={`absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[320px] transition-all duration-200 ${
                    desktopDropdown === "company"
                      ? "opacity-100 visible translate-y-0"
                      : "opacity-0 invisible -translate-y-1.5 pointer-events-none"
                  }`}
                >
                  <div className="bg-white rounded-2xl shadow-[0_20px_50px_-14px_rgba(15,23,42,0.14)] border border-slate-200/80 p-2">
                    {companyLinks.map((item) => {
                      const Icon = item.icon;
                      const active = location.pathname === item.path;
                      return (
                        <Link
                          key={item.path}
                          to={item.path}
                          onClick={closeDesktop}
                          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition group/item ${
                            active
                              ? "bg-blue-50 text-blue-700"
                              : "hover:bg-slate-50"
                          }`}
                        >
                          <div
                            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition ${
                              active
                                ? "bg-blue-600 text-white"
                                : "bg-slate-100 text-slate-600 group-hover/item:bg-blue-600 group-hover/item:text-white"
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <p
                              className={`text-sm font-semibold leading-tight ${
                                active
                                  ? "text-blue-700"
                                  : "text-slate-900 group-hover/item:text-blue-700"
                              }`}
                            >
                              {item.name}
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {item.desc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Work Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnterMenu("work")}
                onMouseLeave={handleMouseLeaveMenu}
              >
                <button
                  type="button"
                  onClick={() => handleToggleMenuClick("work")}
                  aria-expanded={desktopDropdown === "work"}
                  className={navLinkClass(
                    isWorkActive,
                    desktopDropdown === "work"
                  )}
                >
                  Work
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      desktopDropdown === "work"
                        ? "rotate-180 text-blue-600"
                        : ""
                    }`}
                  />
                  {activeIndicator(isWorkActive, desktopDropdown === "work")}
                </button>

                <div
                  className={`absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[300px] transition-all duration-200 ${
                    desktopDropdown === "work"
                      ? "opacity-100 visible translate-y-0"
                      : "opacity-0 invisible -translate-y-1.5 pointer-events-none"
                  }`}
                >
                  <div className="bg-white rounded-2xl shadow-[0_20px_50px_-14px_rgba(15,23,42,0.14)] border border-slate-200/80 p-2">
                    {workLinks.map((item) => {
                      const Icon = item.icon;
                      const active = location.pathname === item.path;
                      return (
                        <Link
                          key={item.path}
                          to={item.path}
                          onClick={closeDesktop}
                          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition group/item ${
                            active
                              ? "bg-blue-50 text-blue-700"
                              : "hover:bg-slate-50"
                          }`}
                        >
                          <div
                            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition ${
                              active
                                ? "bg-blue-600 text-white"
                                : "bg-slate-100 text-slate-600 group-hover/item:bg-blue-600 group-hover/item:text-white"
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <p
                              className={`text-sm font-semibold leading-tight ${
                                active
                                  ? "text-blue-700"
                                  : "text-slate-900 group-hover/item:text-blue-700"
                              }`}
                            >
                              {item.name}
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {item.desc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>

              <Link
                to="/blogs"
                onClick={closeDesktop}
                className={navLinkClass(location.pathname.startsWith("/blogs"))}
              >
                Blog
                {activeIndicator(location.pathname.startsWith("/blogs"))}
              </Link>

              <Link
                to="/contact"
                onClick={closeDesktop}
                className={navLinkClass(location.pathname === "/contact")}
              >
                Contact
                {activeIndicator(location.pathname === "/contact")}
              </Link>
            </nav>

            {/* Right — Auth & CTA */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              {isAuthenticated ? (
                <>
                  <Link
                    to={isAdmin ? "/admin/dashboard" : "/dashboard"}
                    onClick={closeDesktop}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200/80 transition"
                  >
                    {isAdmin ? (
                      <ShieldCheck className="w-4 h-4 shrink-0" />
                    ) : (
                      <LayoutDashboard className="w-4 h-4 shrink-0" />
                    )}
                    {isAdmin ? "Admin Dashboard" : "Dashboard"}
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium text-slate-700 hover:text-rose-700 hover:bg-rose-50 transition cursor-pointer"
                  >
                    <LogOut className="w-4 h-4 shrink-0" />
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={closeDesktop}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-slate-700 hover:text-blue-700 hover:bg-slate-50 transition"
                >
                  Sign In
                </Link>
              )}
              <Link
                to="/request-quote"
                onClick={closeDesktop}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-200/80 hover:-translate-y-0.5 transition-all duration-200"
              >
                Request a Quote
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-2">
              <Link
                to="/request-quote"
                className="px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 shadow-sm"
              >
                Quote
              </Link>
              <button
                type="button"
                onClick={toggleMobileOpen}
                className="p-2.5 rounded-xl text-slate-800 hover:bg-slate-100 transition"
                aria-label="Toggle Menu"
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>

          {/* Centered Full-Container Services Mega Menu Panel */}
          <div
            onMouseEnter={() => handleMouseEnterMenu("services")}
            onMouseLeave={handleMouseLeaveMenu}
            className={`hidden lg:block absolute left-4 right-4 sm:left-6 sm:right-6 lg:left-8 lg:right-8 top-full pt-2.5 transition-all duration-200 ${
              desktopDropdown === "services"
                ? "opacity-100 visible translate-y-0"
                : "opacity-0 invisible -translate-y-2 pointer-events-none"
            }`}
          >
            <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-[0_24px_60px_-15px_rgba(15,23,42,0.16)] border border-slate-200/80 overflow-hidden">
              <div className="grid grid-cols-12">
                {/* Column 1: Web & App */}
                <div className="col-span-4 p-5 border-r border-slate-100">
                  <p className="px-2.5 mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Web &amp; App Engineering
                  </p>
                  <div className="space-y-1">
                    {webAppServices.map(renderServiceItem)}
                  </div>
                </div>

                {/* Column 2: Tech & Enterprise */}
                <div className="col-span-4 p-5 border-r border-slate-100">
                  <p className="px-2.5 mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Cloud, AI &amp; Enterprise
                  </p>
                  <div className="space-y-1">
                    {techEnterpriseServices.map(renderServiceItem)}
                  </div>
                </div>

                {/* Column 3: Clean Blue-White CTA Card */}
                <div className="col-span-4 p-6 bg-gradient-to-br from-slate-50 to-blue-50/70 flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-200 mb-4">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <h3
                      className="text-lg font-bold text-slate-950 leading-snug"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      Need a custom technology roadmap?
                    </h3>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                      Not sure which stack fits your goals? Talk with our
                      engineers for a clear architecture plan and quote.
                    </p>
                  </div>

                  <div className="mt-6 space-y-2.5">
                    <Link
                      to="/request-quote"
                      onClick={closeDesktop}
                      className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm shadow-blue-200 transition"
                    >
                      Get a Free Quote
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to="/services"
                      onClick={closeDesktop}
                      className="flex items-center justify-center gap-1.5 w-full px-4 py-2 rounded-xl text-xs font-semibold text-blue-700 bg-white border border-blue-100 hover:bg-blue-50 transition"
                    >
                      View All 10 Services
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Desktop subtle backdrop tint */}
      <div
        onClick={closeDesktop}
        className={`hidden lg:block fixed inset-0 top-[72px] z-40 bg-slate-900/10 backdrop-blur-[1px] transition-opacity duration-200 ${
          desktopDropdown
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
        aria-hidden="true"
      />

      {/* Mobile Backdrop Overlay */}
      <div
        onClick={closeMobile}
        className={`fixed inset-0 z-40 bg-slate-900/35 backdrop-blur-xs transition-opacity duration-300 lg:hidden ${
          mobileOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
        aria-hidden="true"
      />

      {/* Mobile Right-Side Slide-In Drawer */}
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-[85vw] max-w-sm bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-out lg:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Mobile navigation"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-5 h-[72px] border-b border-slate-100 shrink-0">
          <Link to="/" onClick={closeMobile} className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white">
              <Layers className="w-4 h-4" />
            </div>
            <span
              className="text-lg font-bold tracking-tight text-slate-950"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              SERNITE<span className="text-blue-600">.</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={closeMobile}
            className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition"
            aria-label="Close Menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
          <Link
            to="/"
            onClick={closeMobile}
            className={`flex items-center min-h-[46px] px-3.5 rounded-xl text-base font-medium transition ${
              location.pathname === "/"
                ? "bg-blue-50 text-blue-700"
                : "text-slate-900 hover:bg-slate-50"
            }`}
          >
            Home
          </Link>

          {/* Services Accordion */}
          <div>
            <button
              type="button"
              onClick={() => toggleMobileAccordion("services")}
              aria-expanded={mobileAccordion === "services"}
              className="w-full flex items-center justify-between min-h-[46px] px-3.5 rounded-xl text-base font-medium text-slate-900 hover:bg-slate-50 transition"
            >
              <span>Services (10)</span>
              <ChevronDown
                className={`w-5 h-5 text-slate-500 transition-transform duration-200 ${
                  mobileAccordion === "services"
                    ? "rotate-180 text-blue-600"
                    : ""
                }`}
              />
            </button>
            {mobileAccordion === "services" && (
              <div className="pl-3 mt-1 mb-2 space-y-0.5 border-l-2 border-blue-100 ml-4">
                <Link
                  to="/services"
                  onClick={closeMobile}
                  className="flex items-center min-h-[44px] px-3 rounded-lg text-sm font-semibold text-blue-700 hover:bg-blue-50/70"
                >
                  All Services Overview
                </Link>
                {allServicesLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={closeMobile}
                      className={`flex items-center gap-2.5 min-h-[44px] px-3 rounded-lg text-sm transition ${
                        location.pathname === item.path
                          ? "bg-blue-50 text-blue-700 font-medium"
                          : "text-slate-600 hover:bg-slate-50 hover:text-blue-700"
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0 opacity-80" />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Company Accordion */}
          <div>
            <button
              type="button"
              onClick={() => toggleMobileAccordion("company")}
              aria-expanded={mobileAccordion === "company"}
              className="w-full flex items-center justify-between min-h-[46px] px-3.5 rounded-xl text-base font-medium text-slate-900 hover:bg-slate-50 transition"
            >
              <span>Company</span>
              <ChevronDown
                className={`w-5 h-5 text-slate-500 transition-transform duration-200 ${
                  mobileAccordion === "company"
                    ? "rotate-180 text-blue-600"
                    : ""
                }`}
              />
            </button>
            {mobileAccordion === "company" && (
              <div className="pl-3 mt-1 mb-2 space-y-0.5 border-l-2 border-blue-100 ml-4">
                {companyLinks.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={closeMobile}
                    className={`flex items-center min-h-[44px] px-3 rounded-lg text-sm transition ${
                      location.pathname === item.path
                        ? "bg-blue-50 text-blue-700 font-medium"
                        : "text-slate-600 hover:bg-slate-50 hover:text-blue-700"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Work Accordion */}
          <div>
            <button
              type="button"
              onClick={() => toggleMobileAccordion("work")}
              aria-expanded={mobileAccordion === "work"}
              className="w-full flex items-center justify-between min-h-[46px] px-3.5 rounded-xl text-base font-medium text-slate-900 hover:bg-slate-50 transition"
            >
              <span>Work</span>
              <ChevronDown
                className={`w-5 h-5 text-slate-500 transition-transform duration-200 ${
                  mobileAccordion === "work" ? "rotate-180 text-blue-600" : ""
                }`}
              />
            </button>
            {mobileAccordion === "work" && (
              <div className="pl-3 mt-1 mb-2 space-y-0.5 border-l-2 border-blue-100 ml-4">
                {workLinks.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={closeMobile}
                    className={`flex items-center min-h-[44px] px-3 rounded-lg text-sm transition ${
                      location.pathname === item.path
                        ? "bg-blue-50 text-blue-700 font-medium"
                        : "text-slate-600 hover:bg-slate-50 hover:text-blue-700"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/blogs"
            onClick={closeMobile}
            className={`flex items-center min-h-[46px] px-3.5 rounded-xl text-base font-medium transition ${
              location.pathname.startsWith("/blogs")
                ? "bg-blue-50 text-blue-700"
                : "text-slate-900 hover:bg-slate-50"
            }`}
          >
            Blog
          </Link>

          <Link
            to="/contact"
            onClick={closeMobile}
            className={`flex items-center min-h-[46px] px-3.5 rounded-xl text-base font-medium transition ${
              location.pathname === "/contact"
                ? "bg-blue-50 text-blue-700"
                : "text-slate-900 hover:bg-slate-50"
            }`}
          >
            Contact
          </Link>
        </div>

        {/* Drawer Pinned Bottom Actions */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 space-y-2.5 shrink-0">
          <Link
            to="/request-quote"
            onClick={closeMobile}
            className="flex items-center justify-center min-h-[46px] w-full rounded-xl text-sm font-semibold text-white bg-blue-600 shadow-md shadow-blue-200/70"
          >
            Request a Quote
          </Link>
          {isAuthenticated ? (
            <>
              <Link
                to={isAdmin ? "/admin/dashboard" : "/dashboard"}
                onClick={closeMobile}
                className="flex items-center justify-center gap-2 min-h-[46px] w-full rounded-xl text-sm font-semibold text-blue-700 bg-blue-50 border border-blue-200 hover:bg-blue-100"
              >
                {isAdmin ? (
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                ) : (
                  <LayoutDashboard className="w-4 h-4 shrink-0" />
                )}
                {isAdmin ? "Admin Dashboard" : "Dashboard"}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center justify-center gap-2 min-h-[46px] w-full rounded-xl text-sm font-semibold text-rose-700 bg-white border border-rose-200 hover:bg-rose-50 cursor-pointer"
              >
                <LogOut className="w-4 h-4 shrink-0" />
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              onClick={closeMobile}
              className="flex items-center justify-center min-h-[46px] w-full rounded-xl text-sm font-semibold text-slate-900 bg-white border border-slate-200 hover:bg-slate-50"
            >
              Sign In / Register
            </Link>
          )}
        </div>
      </aside>
    </>
  );
};

export default Navbar;
