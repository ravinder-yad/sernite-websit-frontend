import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  ShieldCheck,
  FileText,
  FolderKanban,
  BookOpen,
  MessageSquareQuote,
  Briefcase,
  ArrowRight,
  Loader2,
  AlertCircle,
  Inbox,
} from "lucide-react";
import api from "../../api/axios";
import AdminLayout from "../../components/admin/AdminLayout";

const quickModules = [
  {
    name: "Quote Inquiries",
    desc: "Review quote requests & reply via email/WhatsApp",
    path: "/admin/inquiries",
    icon: FileText,
  },
  {
    name: "Manage Projects",
    desc: "Add or edit portfolio & live work",
    path: "/admin/projects",
    icon: FolderKanban,
  },
  {
    name: "Manage Blogs",
    desc: "Publish or edit tech articles",
    path: "/admin/blogs",
    icon: BookOpen,
  },
  {
    name: "Testimonials",
    desc: "Approve & curate client reviews",
    path: "/admin/testimonials",
    icon: MessageSquareQuote,
  },
  {
    name: "Careers & Apps",
    desc: "Post jobs & review applicants",
    path: "/admin/careers",
    icon: Briefcase,
  },
];

const statusBadge = (status) => {
  if (status === "Quoted")
    return "bg-emerald-50 text-emerald-700 border-emerald-200";
  if (status === "In Review")
    return "bg-blue-50 text-blue-700 border-blue-200";
  if (status === "Closed")
    return "bg-slate-100 text-slate-600 border-slate-200";
  return "bg-amber-50 text-amber-700 border-amber-200";
};

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    verifiedUsers: 0,
    pendingUsers: 0,
    adminCount: 0,
    totalInquiries: 0,
    newInquiries: 0,
    totalContacts: 0,
  });
  const [recentInquiries, setRecentInquiries] = useState([]);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    Promise.all([api.get("/admin/stats"), api.get("/admin/users")])
      .then(([statsRes, usersRes]) => {
        if (ignore) return;
        if (statsRes.data?.stats) setStats(statsRes.data.stats);
        if (statsRes.data?.recentInquiries)
          setRecentInquiries(statsRes.data.recentInquiries);
        if (usersRes.data?.users) setUsers(usersRes.data.users);
      })
      .catch((err) => {
        if (ignore) return;
        setError(
          err.response?.data?.message ||
            "Could not load live admin data from the server."
        );
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  const query = search.trim().toLowerCase();
  const filteredUsers = users.filter(
    (u) =>
      !query ||
      u.name?.toLowerCase().includes(query) ||
      u.email?.toLowerCase().includes(query) ||
      u.role?.toLowerCase().includes(query)
  );

  const statCards = [
    {
      label: "Quote Inquiries",
      value: stats.totalInquiries,
      sub: `${stats.newInquiries} new`,
      icon: FileText,
      accent: "bg-blue-50 text-blue-600",
    },
    {
      label: "Contact Messages",
      value: stats.totalContacts,
      sub: "Contact form",
      icon: Inbox,
      accent: "bg-sky-50 text-sky-600",
    },
    {
      label: "Registered Users",
      value: stats.totalUsers,
      sub: `${stats.verifiedUsers} verified`,
      icon: Users,
      accent: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Admin Accounts",
      value: stats.adminCount,
      sub: "Authorized",
      icon: ShieldCheck,
      accent: "bg-slate-100 text-slate-700",
    },
  ];

  return (
    <AdminLayout
      title="Dashboard Overview"
      searchValue={search}
      onSearchChange={setSearch}
      searchPlaceholder="Search users by name, email, role..."
    >
      <div className="space-y-6">
        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-800"
          >
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-rose-600" />
            <span>{error}</span>
          </div>
        )}

        {/* Live MongoDB Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="rounded-2xl bg-white border border-slate-200/80 p-5 flex items-center justify-between gap-3"
              >
                <div>
                  <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    {card.label}
                  </p>
                  <p className="mt-1.5 text-3xl font-bold text-slate-950 tabular-nums">
                    {loading ? "—" : card.value}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{card.sub}</p>
                </div>
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${card.accent}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Phase 1 Management Modules */}
        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400 mb-3">
            Quick Management
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {quickModules.map((mod) => {
              const Icon = mod.icon;
              return (
                <Link
                  key={mod.path}
                  to={mod.path}
                  className="group rounded-2xl bg-white border border-slate-200/80 hover:border-blue-300 p-4 flex flex-col justify-between transition-all hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <div className="mt-4">
                    <h3 className="text-sm font-bold text-slate-950 group-hover:text-blue-700">
                      {mod.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">{mod.desc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Latest 5 Quote Inquiries */}
        <div className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
            <h2 className="text-sm font-bold text-slate-950 uppercase tracking-wider">
              Latest Quote Inquiries
            </h2>
            <Link
              to="/admin/inquiries"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800"
            >
              Manage All
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          {loading ? (
            <div className="py-10 flex items-center justify-center gap-2 text-sm text-slate-500">
              <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
              Loading inquiries...
            </div>
          ) : recentInquiries.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">
              No quote inquiries yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F8FAFC] text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-3">Client</th>
                    <th className="px-6 py-3">Reference</th>
                    <th className="px-6 py-3">Budget</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentInquiries.map((inq) => (
                    <tr key={inq._id} className="hover:bg-[#F8FAFC]/80">
                      <td className="px-6 py-3.5">
                        <p className="font-semibold text-slate-900">{inq.name}</p>
                        <p className="text-xs text-slate-500">{inq.email}</p>
                      </td>
                      <td className="px-6 py-3.5 text-xs font-semibold text-blue-600">
                        {inq.referenceId}
                      </td>
                      <td className="px-6 py-3.5 text-xs text-slate-600">
                        {inq.budget}
                      </td>
                      <td className="px-6 py-3.5">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold border ${statusBadge(
                            inq.status
                          )}`}
                        >
                          {inq.status}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        <Link
                          to="/admin/inquiries"
                          className="text-xs font-semibold text-blue-700 hover:underline"
                        >
                          View →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Live Registered Users & Roles Table */}
        <div
          id="users"
          className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden"
        >
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
            <h2 className="text-sm font-bold text-slate-950 uppercase tracking-wider">
              Users &amp; Roles (Live MongoDB)
            </h2>
            <span className="text-xs font-medium text-slate-500">
              {filteredUsers.length} record{filteredUsers.length === 1 ? "" : "s"}
            </span>
          </div>

          {loading ? (
            <div className="py-12 flex items-center justify-center gap-2 text-sm text-slate-500">
              <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
              Loading users...
            </div>
          ) : filteredUsers.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">
              {query
                ? `No users match "${search}".`
                : "No users registered yet."}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F8FAFC] text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-3.5">Name</th>
                    <th className="px-6 py-3.5">Email</th>
                    <th className="px-6 py-3.5">Role</th>
                    <th className="px-6 py-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredUsers.map((u) => (
                    <tr key={u._id} className="hover:bg-[#F8FAFC]/80">
                      <td className="px-6 py-3.5 font-semibold text-slate-900">
                        {u.name}
                      </td>
                      <td className="px-6 py-3.5 text-slate-600">{u.email}</td>
                      <td className="px-6 py-3.5">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${
                            u.role === "admin"
                              ? "bg-blue-50 text-blue-700 border border-blue-200"
                              : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {u.role}
                        </span>
                      </td>
                      <td className="px-6 py-3.5">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            u.isVerified
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {u.isVerified ? "Verified" : "Pending OTP"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
