import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  Layers,
  LayoutDashboard,
  FileText,
  FolderKanban,
  Briefcase,
  BookOpen,
  MessageSquareQuote,
  Users,
  ExternalLink,
  LogOut,
  Menu,
  X,
  Search,
  Plus,
  Bell,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";
import api from "../../api/axios";
import { useAuth } from "../../context/useAuth";

const NAV_GROUPS = [
  {
    title: "Main",
    items: [
      {
        label: "Dashboard Overview",
        path: "/admin/dashboard",
        icon: LayoutDashboard,
        match: ["/admin", "/admin/dashboard"],
      },
    ],
  },
  {
    title: "Business & Leads",
    items: [
      {
        label: "Quote Inquiries",
        path: "/admin/inquiries",
        icon: FileText,
        badge: "Leads",
      },
      {
        label: "Manage Projects",
        path: "/admin/projects",
        icon: FolderKanban,
      },
      {
        label: "Careers & Apps",
        path: "/admin/careers",
        icon: Briefcase,
      },
    ],
  },
  {
    title: "Content & Website",
    items: [
      {
        label: "Manage Blogs",
        path: "/admin/blogs",
        icon: BookOpen,
      },
      {
        label: "Testimonials",
        path: "/admin/testimonials",
        icon: MessageSquareQuote,
      },
    ],
  },
  {
    title: "Users & System",
    items: [
      {
        label: "Users & Roles",
        path: "/admin/users",
        icon: Users,
      },
    ],
  },
];

const QUICK_ADD_ITEMS = [
  { label: "Add Project", path: "/admin/projects", icon: FolderKanban },
  { label: "Write Blog", path: "/admin/blogs", icon: BookOpen },
  { label: "Post Job", path: "/admin/careers", icon: Briefcase },
];

const AdminLayout = ({
  title = "Dashboard Overview",
  subtitle = "",
  searchValue,
  onSearchChange,
  searchPlaceholder = "Search users, projects, blogs...",
  children,
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState("");
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const quickAddRef = useRef(null);
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    let ignore = false;
    api
      .get("/notifications")
      .then((res) => {
        if (ignore) return;
        setNotifications(res.data?.notifications || []);
        setUnreadCount(res.data?.unreadCount || 0);
      })
      .catch(() => {});
    return () => {
      ignore = true;
    };
  }, [location.pathname]);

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
      if (quickAddRef.current && !quickAddRef.current.contains(e.target)) {
        setQuickAddOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const search = onSearchChange ? searchValue : localSearch;
  const handleSearch = (val) => {
    if (onSearchChange) {
      onSearchChange(val);
    } else {
      setLocalSearch(val);
    }
  };

  const handleLogout = () => {
    logout();
    toast.success("Admin signed out.");
    navigate("/login");
  };

  const isItemActive = (item) => {
    if (item.path.includes("#")) return false;
    if (item.match) return item.match.includes(location.pathname);
    return location.pathname === item.path;
  };

  const initials = (user?.name || "A")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white">
      {/* Top Brand Zone */}
      <div className="h-16 px-5 border-b border-slate-200/80 flex items-center justify-between shrink-0">
        <Link
          to="/admin/dashboard"
          className="inline-flex items-center gap-2.5 group"
        >
          <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <Layers className="w-4 h-4" />
          </span>
          <span className="flex items-center gap-2">
            <span
              className="text-lg font-bold tracking-tight text-slate-950"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              SERNITE<span className="text-blue-600">.</span>
            </span>
            <span className="px-1.5 py-0.5 rounded-md bg-blue-50 border border-blue-200 text-[9.5px] font-bold uppercase tracking-wider text-blue-700 leading-none">
              Admin
            </span>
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

      {/* Grouped Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-5 overflow-y-auto">
        {NAV_GROUPS.map((group) => (
          <div key={group.title}>
            <p className="px-3 mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-400">
              {group.title}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = isItemActive(item);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setSidebarOpen(false)}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-[13.5px] font-medium transition-all ${
                      active
                        ? "bg-blue-50 text-blue-700 font-semibold shadow-[inset_3px_0_0_#2563EB]"
                        : "text-slate-600 hover:text-slate-950 hover:bg-slate-50"
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          active ? "text-blue-600" : "text-slate-400"
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.badge && (
                      <span className="px-1.5 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold leading-none shrink-0">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Sticky Sidebar Footer */}
      <div className="p-3 border-t border-slate-200/80 space-y-1 shrink-0">
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-[13.5px] font-medium text-slate-600 hover:text-blue-700 hover:bg-slate-50 transition-colors"
        >
          <span>View Live Site</span>
          <ExternalLink className="w-4 h-4 text-slate-400" />
        </a>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-medium text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex text-slate-900">
      {/* Desktop Fixed Sidebar (256px) */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 w-64 border-r border-slate-200/80 z-30">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            aria-hidden="true"
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-slate-950/35 backdrop-blur-[2px]"
          />
          <aside className="relative w-64 max-w-[82vw] h-full shadow-2xl z-10">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen min-w-0">
        {/* Sticky Slim 64px Topbar */}
        <header className="sticky top-0 z-20 h-16 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          {/* Left: Mobile Menu + Breadcrumb / Title */}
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
              <p className="hidden sm:block text-[11px] font-medium text-slate-400 leading-none mb-0.5">
                Admin / <span className="text-slate-600">{title}</span>
              </p>
              <h1
                className="text-base sm:text-lg font-bold text-slate-950 truncate leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {title}
              </h1>
            </div>
          </div>

          {/* Right: Search + Quick Add + Notifications + Profile Dropdown */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Global Search */}
            <div className="hidden md:block relative w-52 xl:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search || ""}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder={searchPlaceholder}
                aria-label="Global admin search"
                className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200/90 pl-9 pr-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all"
              />
            </div>

            {/* + New Quick Add Dropdown */}
            <div ref={quickAddRef} className="relative">
              <button
                type="button"
                onClick={() => setQuickAddOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-colors cursor-pointer shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">New</span>
                <ChevronDown className="w-3 h-3 hidden sm:inline opacity-80" />
              </button>

              {quickAddOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-white border border-slate-200 shadow-xl py-1.5 z-40">
                  <p className="px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Quick Create
                  </p>
                  {QUICK_ADD_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setQuickAddOpen(false)}
                        className="flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                      >
                        <Icon className="w-3.5 h-3.5 text-slate-400" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Notification Bell */}
            <div ref={notifRef} className="relative">
              <button
                type="button"
                onClick={handleToggleNotif}
                aria-label="Admin notifications"
                className="relative p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <Bell className="w-[18px] h-[18px]" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white" />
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
                        <Link
                          key={n._id}
                          to={n.link || "/admin/inquiries"}
                          onClick={() => setNotifOpen(false)}
                          className="block px-4 py-3 text-xs hover:bg-slate-50"
                        >
                          <p className="font-semibold text-slate-800">
                            {n.title}
                          </p>
                          {n.message && (
                            <p className="text-slate-500 mt-0.5 truncate">
                              {n.message}
                            </p>
                          )}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Admin Profile Dropdown */}
            <div ref={profileRef} className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((v) => !v)}
                className="inline-flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-900 to-blue-700 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  {initials}
                </span>
                <span className="hidden xl:flex flex-col items-start leading-tight">
                  <span className="text-xs font-semibold text-slate-900 max-w-[110px] truncate">
                    {user?.name || "Admin"}
                  </span>
                  <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">
                    Admin
                  </span>
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-white border border-slate-200 shadow-xl py-1.5 z-40">
                  <div className="px-3.5 py-2 border-b border-slate-100">
                    <p className="text-xs font-bold text-slate-900 truncate flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      {user?.name || "Sernite Admin"}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate mt-0.5">
                      {user?.email}
                    </p>
                  </div>
                  <Link
                    to="/admin/dashboard"
                    onClick={() => setProfileOpen(false)}
                    className="block px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Dashboard Overview
                  </Link>
                  <a
                    href="/"
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setProfileOpen(false)}
                    className="block px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    View Live Website
                  </a>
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

        {/* Main Workspace */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {subtitle && (
            <p className="text-sm text-slate-500 mb-5">{subtitle}</p>
          )}
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
