import { useEffect, useState, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  Layers,
  LayoutDashboard,
  FolderKanban,
  FileText,
  Settings,
  MessageSquare,
  ExternalLink,
  LogOut,
  Menu,
  X,
  Search,
  Plus,
  Bell,
  ChevronDown,
  User,
  Mail,
  Phone,
  ShieldCheck,
  CheckCircle2,
  Circle,
  ArrowRight,
  Lock,
  Loader2,
  Sparkles,
  Calendar,
  Link2,
  Clock,
  Send,
} from "lucide-react";
import api from "../../api/axios";
import { useAuth } from "../../context/useAuth";

const NAV_ITEMS = [
  { id: "overview", label: "Dashboard", icon: LayoutDashboard },
  { id: "projects", label: "My Projects", icon: FolderKanban },
  { id: "quotes", label: "My Quotes", icon: FileText },
  { id: "settings", label: "Profile Settings", icon: Settings },
];

const projectStatusLabel = (status) => {
  if (status === "under_review") return "Under Review";
  if (status === "in_progress") return "In Progress";
  if (status === "completed") return "Completed";
  if (status === "live") return "Live";
  return "Draft";
};

const statusBadgeClass = (status) => {
  if (status === "Quoted")
    return "bg-purple-50 text-purple-700 border-purple-200";
  if (status === "New")
    return "bg-blue-50 text-blue-700 border-blue-200";
  if (status === "completed" || status === "Completed" || status === "live")
    return "bg-emerald-50 text-emerald-700 border-emerald-200";
  if (status === "in_progress" || status === "In Progress")
    return "bg-blue-50 text-blue-700 border-blue-200";
  if (status === "under_review" || status === "Under Review" || status === "In Review")
    return "bg-amber-50 text-amber-700 border-amber-200";
  if (status === "Closed")
    return "bg-slate-100 text-slate-600 border-slate-200";
  return "bg-amber-50 text-amber-700 border-amber-200";
};

const formatDate = (iso) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const PROJECT_FILTERS = [
  { value: "all", label: "All" },
  { value: "in_progress", label: "In Progress" },
  { value: "under_review", label: "Under Review" },
  { value: "completed", label: "Completed" },
];

const QUOTE_FILTERS = ["All", "New", "In Review", "Quoted", "Closed"];

const TAB_PATHS = {
  overview: "/dashboard",
  projects: "/dashboard/projects",
  quotes: "/dashboard/quotes",
  settings: "/dashboard/settings",
};

const getTabFromPath = (pathname, fallback = "overview") => {
  if (pathname === "/dashboard/projects") return "projects";
  if (pathname === "/dashboard/quotes") return "quotes";
  if (pathname === "/dashboard/settings") return "settings";
  if (pathname === "/dashboard") return fallback;
  return fallback;
};

const UserDashboard = ({ initialTab = "overview" }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, token, isAdmin, login, logout } = useAuth();

  const activeTab = getTabFromPath(location.pathname, initialTab);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [profile, setProfile] = useState(user);
  const [projects, setProjects] = useState([]);
  const [projectFilter, setProjectFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const [quotes, setQuotes] = useState([]);
  const [quoteFilter, setQuoteFilter] = useState("All");
  const [selectedQuote, setSelectedQuote] = useState(null);
  const [quoteReplyText, setQuoteReplyText] = useState("");
  const [sendingQuoteReply, setSendingQuoteReply] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  // Profile Settings form state
  const [profileForm, setProfileForm] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
  });
  const [savingProfile, setSavingProfile] = useState(false);

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [savingPassword, setSavingPassword] = useState(false);

  const menuRef = useRef(null);
  const notifRef = useRef(null);

  useEffect(() => {
    let ignore = false;
    Promise.allSettled([
      api.get("/auth/me"),
      api.get("/projects/mine"),
      api.get("/inquiries/my-quotes"),
      api.get("/notifications"),
    ]).then(([meRes, projectsRes, quotesRes, notifRes]) => {
      if (ignore) return;
      if (meRes.status === "fulfilled" && meRes.value.data?.user) {
        const u = meRes.value.data.user;
        setProfile(u);
        setProfileForm({ name: u.name || "", phone: u.phone || "" });
      }
      if (projectsRes.status === "fulfilled") {
        setProjects(projectsRes.value.data?.projects || []);
      }
      if (quotesRes.status === "fulfilled") {
        setQuotes(quotesRes.value.data?.inquiries || []);
      }
      if (notifRes.status === "fulfilled") {
        setNotifications(notifRes.value.data?.notifications || []);
        setUnreadCount(notifRes.value.data?.unreadCount || 0);
      }
    });
    return () => {
      ignore = true;
    };
  }, []);

  const handleToggleNotif = () => {
    setNotifOpen((v) => {
      const next = !v;
      if (next && unreadCount > 0) {
        api.put("/notifications/read").catch(() => {});
        setUnreadCount(0);
        setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
      }
      return next;
    });
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setProfileMenuOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const activeUser = profile || user;
  const firstName = activeUser?.name?.split(" ")[0] || "there";
  const initials = (activeUser?.name || "U")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const currentNav =
    NAV_ITEMS.find((i) => i.id === activeTab) || NAV_ITEMS[0];

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully.");
    navigate("/login");
  };

  const switchTab = (tabId) => {
    navigate(TAB_PATHS[tabId] || "/dashboard");
    setSidebarOpen(false);
    setProfileMenuOpen(false);
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();
    if (!profileForm.name.trim() || profileForm.name.trim().length < 2) {
      toast.error("Please enter a valid full name.");
      return;
    }
    setSavingProfile(true);
    try {
      const res = await api.put("/auth/profile", {
        name: profileForm.name.trim(),
        phone: profileForm.phone.trim(),
      });
      if (res.data?.user) {
        setProfile(res.data.user);
        const remember = Boolean(localStorage.getItem("sernite_token"));
        login({ token, user: res.data.user, remember });
      }
      toast.success("Profile updated!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update profile.");
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSave = async (e) => {
    e.preventDefault();
    if (!passwordForm.currentPassword) {
      toast.error("Enter your current password.");
      return;
    }
    if (passwordForm.newPassword.length < 8) {
      toast.error("New password must be at least 8 characters.");
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error("New passwords do not match.");
      return;
    }
    setSavingPassword(true);
    try {
      const res = await api.put("/auth/change-password", {
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });
      if (res.data?.token) {
        const remember = Boolean(localStorage.getItem("sernite_token"));
        login({ token: res.data.token, user: activeUser, remember });
      }
      setPasswordForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      toast.success(
        res.data?.message || "Password changed! Other devices signed out."
      );
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not change password.");
    } finally {
      setSavingPassword(false);
    }
  };

  const handleLogoutAll = async () => {
    try {
      await api.post("/auth/logout-all");
      toast.success("Signed out from all devices.");
      logout();
      navigate("/login");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Could not sign out from all devices."
      );
    }
  };

  const handleUserQuoteReply = async (e) => {
    e.preventDefault();
    if (!selectedQuote || !quoteReplyText.trim()) return;
    setSendingQuoteReply(true);
    try {
      const res = await api.post(`/inquiries/${selectedQuote._id}/user-reply`, {
        message: quoteReplyText.trim(),
      });
      const updated = res.data?.inquiry;
      if (updated) {
        setSelectedQuote(updated);
        setQuotes((prev) =>
          prev.map((q) => (q._id === updated._id ? updated : q))
        );
      }
      setQuoteReplyText("");
      toast.success("Follow-up sent to Sernite team!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not send reply.");
    } finally {
      setSendingQuoteReply(false);
    }
  };

  const query = searchQuery.trim().toLowerCase();
  const filteredProjects = projects.filter((p) => {
    const matchStatus =
      projectFilter === "all" || p.status === projectFilter;
    const matchQuery =
      !query ||
      p.title?.toLowerCase().includes(query) ||
      p.category?.toLowerCase().includes(query) ||
      p.status?.toLowerCase().includes(query);
    return matchStatus && matchQuery;
  });
  const completedCount = projects.filter(
    (p) => p.status === "completed" || p.status === "live"
  ).length;
  const activeCount = projects.length - completedCount;
  const filteredQuotes = quotes.filter((q) => {
    const matchStatus = quoteFilter === "All" || q.status === quoteFilter;
    const matchQuery =
      !query ||
      q.referenceId?.toLowerCase().includes(query) ||
      q.services?.some((s) => s.toLowerCase().includes(query)) ||
      q.status?.toLowerCase().includes(query);
    return matchStatus && matchQuery;
  });
  const pendingQuotesCount = quotes.filter(
    (q) => q.status === "New" || q.status === "In Review"
  ).length;
  const quotedCount = quotes.filter((q) => q.status === "Quoted").length;

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Top Brand Zone */}
      <div className="h-16 px-5 border-b border-slate-200/80 flex items-center justify-between shrink-0">
        <Link to="/" className="inline-flex items-center gap-2.5 group">
          <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <Layers className="w-4 h-4" />
          </span>
          <span
            className="text-lg font-bold tracking-tight text-slate-950"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            SERNITE<span className="text-blue-600">.</span>
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
          className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Main Navigation Links (4 Core Items) */}
      <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
        <p className="px-3 mb-2 text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-400">
          Client Menu
        </p>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => switchTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                active
                  ? "bg-blue-50 text-blue-700 font-semibold shadow-[inset_3px_0_0_#2563EB]"
                  : "text-slate-600 hover:text-slate-950 hover:bg-slate-50"
              }`}
            >
              <Icon
                className={`w-4 h-4 shrink-0 ${
                  active ? "text-blue-600" : "text-slate-400"
                }`}
              />
              <span>{item.label}</span>
            </button>
          );
        })}

        <div className="pt-5">
          <p className="px-3 mb-2 text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-400">
            Quick Access
          </p>
          <Link
            to="/contact"
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:text-slate-950 hover:bg-slate-50 transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-slate-400 shrink-0" />
            <span>Support &amp; Messages</span>
          </Link>
          {isAdmin && (
            <Link
              to="/admin/dashboard"
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-blue-700 hover:bg-blue-50 transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Admin Panel</span>
            </Link>
          )}
        </div>
      </nav>

      {/* Bottom Links */}
      <div className="p-3 border-t border-slate-200/80 space-y-1 shrink-0">
        <Link
          to="/"
          className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:text-blue-700 hover:bg-slate-50 transition-colors"
        >
          <span>Back to Website</span>
          <ExternalLink className="w-4 h-4 text-slate-400" />
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex text-slate-900">
      {/* Desktop Fixed Left Sidebar (256px) */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 w-64 bg-white border-r border-slate-200/80 z-30">
        {sidebarContent}
      </aside>

      {/* Mobile Collapsible Drawer Sidebar */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            aria-hidden="true"
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-slate-950/35 backdrop-blur-[2px]"
          />
          <aside className="relative w-64 max-w-[82vw] bg-white h-full shadow-2xl z-10">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen min-w-0">
        {/* Sticky Slim 64px Topbar */}
        <header className="sticky top-0 z-20 h-16 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          {/* Left: Mobile Toggle + Page Title */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1
                className="text-lg sm:text-xl font-bold text-slate-950 truncate leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {activeTab === "overview"
                  ? `Welcome back, ${firstName}`
                  : currentNav.label}
              </h1>
            </div>
          </div>

          {/* Right: Search + Quick Action + Bell + Profile Dropdown */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Compact Search */}
            <div className="hidden md:block relative w-52 xl:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeTab === "overview" && e.target.value.trim()) {
                    switchTab("projects");
                  }
                }}
                placeholder="Search projects or quotes..."
                aria-label="Search projects or quotes"
                className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200/90 pl-9 pr-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all"
              />
            </div>

            {/* + Request a Quote Quick Action */}
            <Link
              to="/request-quote"
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-colors shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Request a Quote</span>
              <span className="sm:hidden">Quote</span>
            </Link>

            {/* Notification Bell */}
            <div ref={notifRef} className="relative">
              <button
                type="button"
                onClick={handleToggleNotif}
                aria-label="Notifications"
                className="relative p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <Bell className="w-[18px] h-[18px]" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-600 ring-2 ring-white" />
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-white border border-slate-200 shadow-xl py-2 z-40">
                  <div className="px-4 py-2 border-b border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">
                      Notifications
                    </span>
                    <span className="text-[11px] font-medium text-slate-400">
                      {notifications.length} total
                    </span>
                  </div>
                  {notifications.length === 0 ? (
                    <p className="px-4 py-5 text-center text-xs text-slate-500">
                      No notifications yet.
                    </p>
                  ) : (
                    <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                      {notifications.map((n) => (
                        <button
                          key={n._id}
                          type="button"
                          onClick={() => {
                            setNotifOpen(false);
                            switchTab(
                              n.link?.includes("projects")
                                ? "projects"
                                : "quotes"
                            );
                          }}
                          className="w-full text-left px-4 py-3 text-xs hover:bg-slate-50 cursor-pointer"
                        >
                          <p className="font-semibold text-slate-800">
                            {n.title}
                          </p>
                          {n.message && (
                            <p className="text-slate-500 mt-0.5 truncate">
                              {n.message}
                            </p>
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* User Profile Dropdown */}
            <div ref={menuRef} className="relative">
              <button
                type="button"
                onClick={() => setProfileMenuOpen((v) => !v)}
                className="inline-flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  {initials}
                </span>
                <span className="hidden xl:block text-xs font-semibold text-slate-800 max-w-[110px] truncate">
                  {activeUser?.name || "Member"}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-white border border-slate-200 shadow-xl py-1.5 z-40">
                  <div className="px-3.5 py-2 border-b border-slate-100">
                    <p className="text-xs font-bold text-slate-900 truncate">
                      {activeUser?.name}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      {activeUser?.email}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => switchTab("settings")}
                    className="w-full text-left px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    My Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => switchTab("settings")}
                    className="w-full text-left px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Settings
                  </button>
                  <div className="border-t border-slate-100 mt-1 pt-1">
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full text-left px-3.5 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 cursor-pointer"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Workspace Canvas */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {/* 1. OVERVIEW / DASHBOARD */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* Summary KPI Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-2xl bg-white border border-slate-200/80 p-5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Active Projects
                    </p>
                    <p className="mt-1.5 text-3xl font-bold text-slate-950 tabular-nums">
                      {activeCount}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {projects.length === 0
                        ? "No active projects yet"
                        : `${completedCount} completed · ${projects.length} total`}
                    </p>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <FolderKanban className="w-5 h-5" />
                  </div>
                </div>

                <div className="rounded-2xl bg-white border border-slate-200/80 p-5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Pending Quotes
                    </p>
                    <p className="mt-1.5 text-3xl font-bold text-slate-950 tabular-nums">
                      {quotes.length}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {quotes.length === 0
                        ? "No quote requests yet"
                        : "Submitted requests"}
                    </p>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                </div>

                <div className="rounded-2xl bg-white border border-slate-200/80 p-5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Account Status
                    </p>
                    <p className="mt-1.5 text-lg font-bold text-emerald-700 flex items-center gap-1.5">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      {activeUser?.isVerified ? "Verified" : "Active"}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5 capitalize">
                      Role: {activeUser?.role || "user"}
                    </p>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Recent Updates + Quick Profile Card */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 rounded-2xl bg-white border border-slate-200/80 p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-bold text-slate-950 uppercase tracking-wider">
                      Recent Project Updates
                    </h2>
                    <button
                      type="button"
                      onClick={() => switchTab("projects")}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800 cursor-pointer"
                    >
                      View All
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {projects.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-slate-200 bg-[#F8FAFC] p-8 text-center space-y-3">
                      <FolderKanban className="w-8 h-8 text-slate-300 mx-auto" />
                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          No project updates yet
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Submit a quote request to kick off your first project with Sernite.
                        </p>
                      </div>
                      <Link
                        to="/request-quote"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Request a Quote
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {projects.slice(0, 3).map((project) => {
                        const pct = Math.min(100, Math.max(0, project.progress || 0));
                        const nextStep = (project.milestones || []).find((m) => !m.isDone);
                        return (
                          <button
                            key={project._id}
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="w-full text-left rounded-xl border border-slate-200/80 hover:border-blue-300 hover:bg-blue-50/20 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors cursor-pointer"
                          >
                            <div className="space-y-1 min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-bold text-slate-950 truncate">
                                  {project.title}
                                </span>
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${statusBadgeClass(
                                    project.status
                                  )}`}
                                >
                                  {projectStatusLabel(project.status)}
                                </span>
                              </div>
                              <p className="text-xs text-slate-500 truncate max-w-md">
                                {project.category}
                                {project.latestUpdate
                                  ? ` · ${project.latestUpdate}`
                                  : nextStep
                                  ? ` · Next: ${nextStep.title}`
                                  : ""}
                              </p>
                            </div>

                            <div className="w-full sm:w-36 shrink-0">
                              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600 mb-1">
                                <span>Progress</span>
                                <span className="tabular-nums">{pct}%</span>
                              </div>
                              <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                                <div
                                  className={`h-full rounded-full transition-all ${
                                    pct >= 100 ? "bg-emerald-500" : "bg-blue-600"
                                  }`}
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Quick Account Summary */}
                <div className="rounded-2xl bg-white border border-slate-200/80 p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-bold text-slate-950 uppercase tracking-wider">
                      Your Account
                    </h2>
                    <Sparkles className="w-4 h-4 text-blue-500" />
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-3 text-slate-700">
                      <User className="w-4 h-4 text-blue-600 shrink-0" />
                      <span className="truncate">{activeUser?.name}</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-700">
                      <Mail className="w-4 h-4 text-blue-600 shrink-0" />
                      <span className="truncate">{activeUser?.email}</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-700">
                      <Phone className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>{activeUser?.phone || "No phone added"}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => switchTab("settings")}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 transition-colors cursor-pointer"
                  >
                    <Settings className="w-3.5 h-3.5" />
                    Edit Profile Settings
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 2. MY PROJECTS */}
          {activeTab === "projects" && (
            <div className="space-y-5">
              {/* Top Header Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <p className="text-sm text-slate-500">
                    Track your active Sernite builds and milestone progress.
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-full px-3 py-1">
                    {activeCount} Active · {completedCount} Completed
                  </span>
                </div>
                <Link
                  to="/request-quote"
                  className="inline-flex w-fit items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-colors shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Request New Project
                </Link>
              </div>

              {/* Status Filter Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {PROJECT_FILTERS.map((f) => {
                  const active = projectFilter === f.value;
                  return (
                    <button
                      key={f.value}
                      type="button"
                      onClick={() => setProjectFilter(f.value)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                        active
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white text-slate-600 border-slate-200 hover:border-blue-300"
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>

              {filteredProjects.length === 0 ? (
                <div className="rounded-2xl bg-white border border-dashed border-slate-200 p-12 text-center space-y-3">
                  <FolderKanban className="w-10 h-10 text-slate-300 mx-auto" />
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {searchQuery
                        ? `No projects match "${searchQuery}"`
                        : projectFilter !== "all"
                        ? "No projects in this status"
                        : "No active projects yet"}
                    </h3>
                    <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
                      Apna naya project start karne ke liye quote request bhejein — work start hote hi live progress aur milestones yahan dikhenge.
                    </p>
                  </div>
                  {!searchQuery && projectFilter === "all" && (
                    <Link
                      to="/request-quote"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                    >
                      Request a Quote
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {filteredProjects.map((project) => {
                    const pct = Math.min(100, Math.max(0, project.progress || 0));
                    const doneSteps = (project.milestones || []).filter((m) => m.isDone).length;
                    const totalSteps = (project.milestones || []).length;
                    return (
                      <div
                        key={project._id}
                        className="rounded-2xl bg-white border border-slate-200/80 hover:border-blue-300 hover:shadow-md transition-all p-6 flex flex-col gap-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-semibold">
                              {project.category}
                            </span>
                            <h3 className="text-base font-bold text-slate-950 mt-2 truncate">
                              {project.title}
                            </h3>
                          </div>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border shrink-0 ${statusBadgeClass(
                              project.status
                            )}`}
                          >
                            {projectStatusLabel(project.status)}
                          </span>
                        </div>

                        {project.shortDescription && (
                          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                            {project.shortDescription}
                          </p>
                        )}

                        <div>
                          <div className="flex items-center justify-between text-xs font-medium text-slate-600 mb-1.5">
                            <span>
                              {totalSteps > 0
                                ? `${doneSteps}/${totalSteps} milestones completed`
                                : "Overall Progress"}
                            </span>
                            <span className="font-bold text-slate-900 tabular-nums">
                              {pct}% Completed
                            </span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all ${
                                pct >= 100 ? "bg-emerald-500" : "bg-blue-600"
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>
                            {project.startDate ? formatDate(project.startDate) : "TBD"}
                            {" → "}
                            {project.deliveryDate
                              ? formatDate(project.deliveryDate)
                              : project.completionDate || "TBD"}
                          </span>
                        </div>

                        <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                            <Clock className="w-3 h-3" />
                            Updated {formatDate(project.updatedAt)}
                          </span>
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:text-blue-800 cursor-pointer"
                          >
                            View Details
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* 3. MY QUOTES / INQUIRIES */}
          {activeTab === "quotes" && (
            <div className="space-y-5">
              {/* Top Header & Quick Action */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <p className="text-sm text-slate-500">
                    Track your submitted quote requests, proposals, and team replies.
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-700 bg-purple-50 border border-purple-200 rounded-full px-3 py-1">
                    {pendingQuotesCount} Pending · {quotedCount} Quoted
                  </span>
                </div>
                <Link
                  to="/request-quote"
                  className="inline-flex w-fit items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-colors shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  New Quote Request
                </Link>
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {QUOTE_FILTERS.map((status) => {
                  const active = quoteFilter === status;
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setQuoteFilter(status)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                        active
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white text-slate-600 border-slate-200 hover:border-blue-300"
                      }`}
                    >
                      {status}
                    </button>
                  );
                })}
              </div>

              {/* Main Quotes Table / Rows */}
              <div className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden">
                {filteredQuotes.length === 0 ? (
                  <div className="p-12 text-center space-y-3">
                    <FileText className="w-10 h-10 text-slate-300 mx-auto" />
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        {searchQuery
                          ? `No quote requests match "${searchQuery}"`
                          : quoteFilter !== "All"
                          ? `No "${quoteFilter}" quote requests`
                          : "No quote requests yet"}
                      </h3>
                      <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
                        Kisi naye project ke liye cost aur timeline jaanne ke liye quote request bhejein.
                      </p>
                    </div>
                    {!searchQuery && quoteFilter === "All" && (
                      <Link
                        to="/request-quote"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                      >
                        Request a Quote
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-[#F8FAFC] text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200/80">
                        <tr>
                          <th className="px-5 py-3.5">Reference &amp; Date</th>
                          <th className="px-5 py-3.5">Service</th>
                          <th className="px-5 py-3.5">Budget &amp; Timeline</th>
                          <th className="px-5 py-3.5">Status</th>
                          <th className="px-5 py-3.5 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredQuotes.map((q) => (
                          <tr
                            key={q._id}
                            className="hover:bg-[#F8FAFC]/80 transition-colors"
                          >
                            <td className="px-5 py-4 whitespace-nowrap">
                              <p className="text-xs font-bold text-blue-700 tabular-nums">
                                #{q.referenceId}
                              </p>
                              <p className="text-[11px] text-slate-500 mt-0.5">
                                {formatDate(q.createdAt)}
                              </p>
                            </td>
                            <td className="px-5 py-4">
                              <div className="flex flex-wrap gap-1 max-w-[240px]">
                                {(q.services || []).length > 0 ? (
                                  q.services.map((srv) => (
                                    <span
                                      key={srv}
                                      className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-semibold"
                                    >
                                      {srv}
                                    </span>
                                  ))
                                ) : (
                                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-semibold">
                                    Custom Project
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="px-5 py-4 whitespace-nowrap">
                              <p className="text-xs font-semibold text-slate-900">
                                {q.budget}
                              </p>
                              <p className="text-[11px] text-slate-500 mt-0.5">
                                {q.timeline}
                              </p>
                            </td>
                            <td className="px-5 py-4 whitespace-nowrap">
                              <div className="flex flex-col items-start gap-1">
                                <span
                                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${statusBadgeClass(
                                    q.status
                                  )}`}
                                >
                                  {q.status}
                                </span>
                                {(q.replies || []).length > 0 && (
                                  <span className="text-[10.5px] font-medium text-blue-600">
                                    {q.replies.length} repl{q.replies.length === 1 ? "y" : "ies"}
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="px-5 py-4 whitespace-nowrap text-right">
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedQuote(q);
                                  setQuoteReplyText("");
                                }}
                                className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:text-blue-800 cursor-pointer"
                              >
                                View Details
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 4. PROFILE SETTINGS (LIVE MONGODB CONNECTED) */}
          {activeTab === "settings" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Update Profile Card */}
              <form
                onSubmit={handleProfileSave}
                className="rounded-2xl bg-white border border-slate-200/80 p-6 space-y-4"
              >
                <div>
                  <h2 className="text-base font-bold text-slate-950">
                    Profile Details
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Update your display name and phone number.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={profileForm.name}
                      onChange={(e) =>
                        setProfileForm((p) => ({ ...p, name: e.target.value }))
                      }
                      className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Email Address (Read-only)
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={activeUser?.email || ""}
                      disabled
                      className="w-full rounded-xl bg-slate-100 border border-slate-200 pl-10 pr-4 py-2.5 text-sm text-slate-500 cursor-not-allowed"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      value={profileForm.phone}
                      onChange={(e) =>
                        setProfileForm((p) => ({ ...p, phone: e.target.value }))
                      }
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={savingProfile}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 transition-colors cursor-pointer"
                >
                  {savingProfile ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    "Save Changes"
                  )}
                </button>
              </form>

              {/* Change Password Card */}
              <form
                onSubmit={handlePasswordSave}
                className="rounded-2xl bg-white border border-slate-200/80 p-6 space-y-4"
              >
                <div>
                  <h2 className="text-base font-bold text-slate-950">
                    Change Password
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Keep your Sernite account safe with a strong password.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Current Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      value={passwordForm.currentPassword}
                      onChange={(e) =>
                        setPasswordForm((p) => ({
                          ...p,
                          currentPassword: e.target.value,
                        }))
                      }
                      placeholder="Enter current password"
                      className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    New Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      value={passwordForm.newPassword}
                      onChange={(e) =>
                        setPasswordForm((p) => ({
                          ...p,
                          newPassword: e.target.value,
                        }))
                      }
                      placeholder="Minimum 8 characters"
                      className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      value={passwordForm.confirmPassword}
                      onChange={(e) =>
                        setPasswordForm((p) => ({
                          ...p,
                          confirmPassword: e.target.value,
                        }))
                      }
                      placeholder="Repeat new password"
                      className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={savingPassword}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-slate-900 hover:bg-blue-600 disabled:bg-slate-400 transition-colors cursor-pointer"
                >
                  {savingPassword ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Updating...
                    </>
                  ) : (
                    "Update Password"
                  )}
                </button>
              </form>

              {/* Account Security & Active Sessions */}
              <div className="lg:col-span-2 rounded-2xl bg-white border border-slate-200/80 p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-base font-bold text-slate-950 flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-emerald-600" />
                      Account Security &amp; Active Sessions
                    </h2>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-semibold">
                      {activeUser?.isVerified ? "Verified Email" : "Protected"}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-slate-500">
                    <span>
                      <strong className="text-slate-700">Last Sign-In:</strong>{" "}
                      {activeUser?.lastLoginAt
                        ? new Date(activeUser.lastLoginAt).toLocaleString(
                            "en-IN",
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                              hour: "numeric",
                              minute: "2-digit",
                              hour12: true,
                            }
                          )
                        : "Current session"}
                    </span>
                    <span>
                      <strong className="text-slate-700">
                        Password Updated:
                      </strong>{" "}
                      {activeUser?.passwordChangedAt
                        ? formatDate(activeUser.passwordChangedAt)
                        : "Not changed yet"}
                    </span>
                    <span className="capitalize">
                      <strong className="text-slate-700">Role:</strong>{" "}
                      {activeUser?.role || "user"}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleLogoutAll}
                  className="inline-flex w-fit items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 hover:bg-rose-100 transition-colors cursor-pointer shrink-0"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out From All Devices
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Project Details Slide-Over Drawer */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            aria-hidden="true"
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-[2px]"
          />
          <aside className="relative w-full max-w-lg bg-white h-full shadow-2xl z-10 flex flex-col">
            {/* Drawer Header */}
            <div className="px-6 py-5 border-b border-slate-200 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-semibold">
                    {selectedProject.category}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${statusBadgeClass(
                      selectedProject.status
                    )}`}
                  >
                    {projectStatusLabel(selectedProject.status)}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-slate-950 leading-snug">
                  {selectedProject.title}
                </h2>
                <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  {selectedProject.startDate
                    ? formatDate(selectedProject.startDate)
                    : "TBD"}
                  {" → "}
                  {selectedProject.deliveryDate
                    ? formatDate(selectedProject.deliveryDate)
                    : selectedProject.completionDate || "TBD"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {selectedProject.shortDescription && (
                <p className="text-sm text-slate-600 leading-relaxed">
                  {selectedProject.shortDescription}
                </p>
              )}

              {/* 1. Progress & Milestones Timeline */}
              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-5 space-y-4">
                <div className="flex items-center justify-between text-xs font-bold text-slate-800 uppercase tracking-wider">
                  <span>Progress &amp; Milestones</span>
                  <span className="text-blue-700 tabular-nums">
                    {Math.min(100, Math.max(0, selectedProject.progress || 0))}% Completed
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      (selectedProject.progress || 0) >= 100
                        ? "bg-emerald-500"
                        : "bg-blue-600"
                    }`}
                    style={{
                      width: `${Math.min(
                        100,
                        Math.max(0, selectedProject.progress || 0)
                      )}%`,
                    }}
                  />
                </div>

                {(selectedProject.milestones || []).length === 0 ? (
                  <p className="text-xs text-slate-500">
                    Milestones will be shared by the Sernite team shortly.
                  </p>
                ) : (
                  <ul className="space-y-2.5 pt-1">
                    {selectedProject.milestones.map((m, idx) => (
                      <li
                        key={`${m.title}-${idx}`}
                        className="flex items-start gap-2.5 text-sm"
                      >
                        {m.isDone ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                        )}
                        <span
                          className={
                            m.isDone
                              ? "text-slate-900 font-medium"
                              : "text-slate-500"
                          }
                        >
                          {m.title}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* 2. Important Links */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                  <Link2 className="w-3.5 h-3.5 text-blue-600" />
                  Important Links
                </h3>
                {selectedProject.liveUrl ||
                selectedProject.figmaUrl ||
                selectedProject.docsUrl ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50/40 text-xs font-semibold text-slate-800 transition-colors"
                      >
                        <span>Live Preview / Staging</span>
                        <ExternalLink className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      </a>
                    )}
                    {selectedProject.figmaUrl && (
                      <a
                        href={selectedProject.figmaUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50/40 text-xs font-semibold text-slate-800 transition-colors"
                      >
                        <span>Figma Design</span>
                        <ExternalLink className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      </a>
                    )}
                    {selectedProject.docsUrl && (
                      <a
                        href={selectedProject.docsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50/40 text-xs font-semibold text-slate-800 transition-colors sm:col-span-2"
                      >
                        <span>Drive Docs / Files</span>
                        <ExternalLink className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      </a>
                    )}
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-slate-200 px-4 py-3.5 text-xs text-slate-500">
                    Staging, Figma, and document links will appear here once shared by our team.
                  </div>
                )}
              </div>

              {/* 3. Latest Admin Update */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Latest Team Update
                </h3>
                <div className="rounded-xl bg-blue-50/70 border border-blue-100 p-4 text-sm text-slate-800 leading-relaxed">
                  {selectedProject.latestUpdate ? (
                    <>
                      <p className="whitespace-pre-wrap">
                        {selectedProject.latestUpdate}
                      </p>
                      <p className="text-[11px] font-medium text-blue-700/80 mt-2">
                        Updated {formatDate(selectedProject.updatedAt)}
                      </p>
                    </>
                  ) : (
                    <p className="text-xs text-slate-600">
                      No status note posted yet. We&rsquo;ll notify you as soon as there&rsquo;s an update.
                    </p>
                  )}
                </div>
              </div>

              {/* Tech Stack Chips */}
              {(selectedProject.techStack || []).length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                    Tech Stack
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.techStack.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 4. Quick Help / Message Button Footer */}
            <div className="p-5 border-t border-slate-200 bg-white flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                Close
              </button>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                Ask a Question
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Quote Detail Slide-Over Drawer */}
      {selectedQuote && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            aria-hidden="true"
            onClick={() => setSelectedQuote(null)}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-[2px]"
          />
          <aside className="relative w-full max-w-lg bg-white h-full shadow-2xl z-10 flex flex-col">
            {/* Drawer Header */}
            <div className="px-6 py-5 border-b border-slate-200 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="text-xs font-bold text-blue-700 tabular-nums">
                    #{selectedQuote.referenceId}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${statusBadgeClass(
                      selectedQuote.status
                    )}`}
                  >
                    {selectedQuote.status}
                  </span>
                  {selectedQuote.ndaRequired && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10.5px] font-semibold">
                      <ShieldCheck className="w-3 h-3" />
                      NDA
                    </span>
                  )}
                </div>
                <h2 className="text-lg font-bold text-slate-950 leading-snug">
                  {(selectedQuote.services || []).join(", ") || "Custom Project"}
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Submitted {formatDate(selectedQuote.createdAt)} · {selectedQuote.budget} · {selectedQuote.timeline}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedQuote(null)}
                aria-label="Close quote details"
                className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* 1. Submitted Summary */}
              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-5 space-y-3">
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Submitted Summary
                </h3>
                <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">
                  {selectedQuote.message}
                </p>
                <div className="pt-2 border-t border-slate-200/70 flex flex-wrap gap-3 text-xs text-slate-600">
                  {selectedQuote.company && (
                    <span>
                      <strong>Company:</strong> {selectedQuote.company}
                    </span>
                  )}
                  {selectedQuote.referenceUrl && (
                    <a
                      href={selectedQuote.referenceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline"
                    >
                      Reference Link
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {selectedQuote.attachmentUrl && (
                    <a
                      href={selectedQuote.attachmentUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline"
                    >
                      Attachment
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>

              {/* 2. Sernite Team Response & Proposal */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Sernite Team Response / Proposal
                </h3>

                {selectedQuote.proposalUrl && (
                  <a
                    href={selectedQuote.proposalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl bg-purple-50 border border-purple-200 hover:bg-purple-100/70 text-xs font-bold text-purple-800 transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <FileText className="w-4 h-4 text-purple-600 shrink-0" />
                      View Proposal / Cost Estimate (PDF / Drive)
                    </span>
                    <ExternalLink className="w-4 h-4 text-purple-600 shrink-0" />
                  </a>
                )}

                {(selectedQuote.replies || []).length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-200 px-4 py-5 text-center text-xs text-slate-500">
                    No team replies yet. Our team typically responds within 24–48 hours.
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {selectedQuote.replies.map((r, idx) => {
                      const isUser = r.sender === "user";
                      return (
                        <div
                          key={r._id || idx}
                          className={`rounded-xl px-4 py-3 text-xs border ${
                            isUser
                              ? "bg-slate-50 border-slate-200 text-slate-800 ml-6"
                              : "bg-blue-50/70 border-blue-100 text-slate-800 mr-6"
                          }`}
                        >
                          <p
                            className={`font-bold mb-1 ${
                              isUser ? "text-slate-700" : "text-blue-700"
                            }`}
                          >
                            {isUser ? "You" : r.senderName || "Sernite Team"} ·{" "}
                            {formatDate(r.createdAt)}
                          </p>
                          <p className="whitespace-pre-wrap leading-relaxed">
                            {r.message}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* 3. Quick Follow-up Reply Form */}
            <form
              onSubmit={handleUserQuoteReply}
              className="p-5 border-t border-slate-200 bg-[#F8FAFC] space-y-2.5"
            >
              <label className="block text-xs font-bold text-slate-700">
                Reply / Ask a Question
              </label>
              <textarea
                rows={2}
                value={quoteReplyText}
                onChange={(e) => setQuoteReplyText(e.target.value)}
                placeholder="Write a follow-up question about this quote..."
                className="w-full rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
              />
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedQuote(null)}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200/70 cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={sendingQuoteReply || !quoteReplyText.trim()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 shadow-sm transition-colors cursor-pointer"
                >
                  {sendingQuoteReply ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Send className="w-3.5 h-3.5" />
                  )}
                  Send Follow-up
                </button>
              </div>
            </form>
          </aside>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
