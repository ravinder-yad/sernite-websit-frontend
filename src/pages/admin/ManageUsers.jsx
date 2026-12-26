import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  Users,
  ShieldCheck,
  CheckCircle2,
  Ban,
  Trash2,
  Loader2,
  AlertTriangle,
} from "lucide-react";
import api from "../../api/axios";
import { useAuth } from "../../context/useAuth";
import AdminLayout from "../../components/admin/AdminLayout";

const FILTER_PILLS = [
  "All",
  "User",
  "Admin",
  "Verified",
  "Unverified",
  "Blocked",
];

const getInitials = (name = "U") =>
  name
    .split(" ")
    .filter(Boolean)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const formatDate = (iso) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const ManageUsers = () => {
  const { user: currentAdmin } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // Confirm modal state: { type: 'role' | 'status' | 'delete', target: userObj }
  const [confirmState, setConfirmState] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let ignore = false;
    api
      .get("/users")
      .then((res) => {
        if (!ignore) setUsers(res.data?.users || []);
      })
      .catch((err) => {
        if (!ignore) {
          toast.error(err.response?.data?.message || "Could not load users.");
        }
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, []);

  const totalCount = users.length;
  const adminCount = users.filter((u) => u.role === "admin").length;
  const verifiedCount = users.filter((u) => u.isVerified).length;
  const blockedCount = users.filter((u) => u.isBlocked).length;

  const isSelf = (u) =>
    String(u._id) === String(currentAdmin?._id) ||
    u.email === currentAdmin?.email;

  const executeConfirmed = async () => {
    if (!confirmState) return;
    const { type, target } = confirmState;
    setBusy(true);
    try {
      if (type === "role") {
        const nextRole = target.role === "admin" ? "user" : "admin";
        const res = await api.patch(`/users/${target._id}/role`, {
          role: nextRole,
        });
        setUsers((prev) =>
          prev.map((u) => (u._id === target._id ? res.data.user : u))
        );
        toast.success(`Role updated to ${nextRole}.`);
      } else if (type === "status") {
        const nextBlocked = !target.isBlocked;
        const res = await api.patch(`/users/${target._id}/status`, {
          isBlocked: nextBlocked,
        });
        setUsers((prev) =>
          prev.map((u) => (u._id === target._id ? res.data.user : u))
        );
        toast.success(nextBlocked ? "User blocked." : "User unblocked.");
      } else if (type === "delete") {
        await api.delete(`/users/${target._id}`);
        setUsers((prev) => prev.filter((u) => u._id !== target._id));
        toast.success("User deleted.");
      }
      setConfirmState(null);
    } catch (err) {
      toast.error(err.response?.data?.message || "Action failed.");
    } finally {
      setBusy(false);
    }
  };

  const q = search.trim().toLowerCase();
  const filtered = users.filter((u) => {
    const matchPill =
      filter === "All" ||
      (filter === "User" && u.role === "user") ||
      (filter === "Admin" && u.role === "admin") ||
      (filter === "Verified" && u.isVerified) ||
      (filter === "Unverified" && !u.isVerified) ||
      (filter === "Blocked" && u.isBlocked);
    const matchQuery =
      !q ||
      u.name?.toLowerCase().includes(q) ||
      u.email?.toLowerCase().includes(q) ||
      u.phone?.toLowerCase().includes(q);
    return matchPill && matchQuery;
  });

  const confirmText = (() => {
    if (!confirmState) return null;
    const { type, target } = confirmState;
    if (type === "role") {
      const next = target.role === "admin" ? "User" : "Admin";
      return {
        title: `Change role to ${next}?`,
        body: `Are you sure you want to change ${target.name} (${target.email}) to ${next}?`,
        btn: `Make ${next}`,
        danger: false,
      };
    }
    if (type === "status") {
      return {
        title: target.isBlocked ? "Unblock user?" : "Block user?",
        body: target.isBlocked
          ? `Allow ${target.name} to sign in and access their dashboard again?`
          : `Block ${target.name} from logging in and using protected routes?`,
        btn: target.isBlocked ? "Unblock" : "Block User",
        danger: !target.isBlocked,
      };
    }
    return {
      title: `Delete "${target.name}"?`,
      body: `This will permanently remove ${target.email} from MongoDB. This action cannot be undone.`,
      btn: "Delete User",
      danger: true,
    };
  })();

  return (
    <AdminLayout
      title="Users & Roles"
      searchValue={search}
      onSearchChange={setSearch}
      searchPlaceholder="Search by name, email, or phone..."
    >
      <div className="space-y-5">
        {/* Mini Counter Stats Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="rounded-2xl bg-white border border-slate-200/80 px-4 py-3.5 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Total Users
              </p>
              <p className="text-2xl font-bold text-slate-950 tabular-nums mt-0.5">
                {loading ? "—" : totalCount}
              </p>
            </div>
            <span className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </span>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200/80 px-4 py-3.5 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Admins
              </p>
              <p className="text-2xl font-bold text-slate-950 tabular-nums mt-0.5">
                {loading ? "—" : adminCount}
              </p>
            </div>
            <span className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </span>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200/80 px-4 py-3.5 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Verified
              </p>
              <p className="text-2xl font-bold text-emerald-700 tabular-nums mt-0.5">
                {loading ? "—" : verifiedCount}
              </p>
            </div>
            <span className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </span>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200/80 px-4 py-3.5 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Blocked
              </p>
              <p className="text-2xl font-bold text-rose-700 tabular-nums mt-0.5">
                {loading ? "—" : blockedCount}
              </p>
            </div>
            <span className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <Ban className="w-4 h-4" />
            </span>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {FILTER_PILLS.map((pill) => (
            <button
              key={pill}
              type="button"
              onClick={() => setFilter(pill)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                filter === pill
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-white text-slate-600 border-slate-200 hover:border-blue-300"
              }`}
            >
              {pill}
            </button>
          ))}
        </div>

        {/* 7-Column Users Table */}
        <div className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden">
          {loading ? (
            <div className="py-14 flex items-center justify-center gap-2 text-sm text-slate-500">
              <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
              Loading users...
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-14 text-center space-y-2">
              <Users className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-sm font-bold text-slate-800">
                No users match your filter
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F8FAFC] text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <tr>
                    <th className="px-4 py-3.5">User Info</th>
                    <th className="px-4 py-3.5">Phone</th>
                    <th className="px-4 py-3.5">Role</th>
                    <th className="px-4 py-3.5">Email Verified</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5">Joined</th>
                    <th className="px-4 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((u) => {
                    const selfRow = isSelf(u);
                    return (
                      <tr key={u._id} className="hover:bg-[#F8FAFC]/80">
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-3 min-w-[200px]">
                            <span
                              className={`w-9 h-9 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
                                u.role === "admin"
                                  ? "bg-slate-900 text-white"
                                  : "bg-blue-50 text-blue-700 border border-blue-200"
                              }`}
                            >
                              {getInitials(u.name)}
                            </span>
                            <div className="min-w-0">
                              <p className="font-semibold text-slate-900 truncate flex items-center gap-1.5">
                                <span>{u.name}</span>
                                {selfRow && (
                                  <span className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 text-[10px] font-bold leading-none">
                                    You
                                  </span>
                                )}
                              </p>
                              <p className="text-xs text-slate-500 truncate">
                                {u.email}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-xs text-slate-600 whitespace-nowrap">
                          {u.phone || "—"}
                        </td>
                        <td className="px-4 py-3.5 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${
                              u.role === "admin"
                                ? "bg-slate-900 text-white"
                                : "bg-blue-50 text-blue-700 border border-blue-200"
                            }`}
                          >
                            {u.role}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 whitespace-nowrap">
                          <span
                            className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                              u.isVerified
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                : "bg-amber-50 text-amber-700 border-amber-200"
                            }`}
                          >
                            {u.isVerified ? "Verified" : "Pending"}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 whitespace-nowrap">
                          <span
                            className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                              u.isBlocked
                                ? "bg-rose-50 text-rose-700 border-rose-200"
                                : "bg-emerald-50 text-emerald-700 border-emerald-200"
                            }`}
                          >
                            {u.isBlocked ? "Blocked" : "Active"}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-xs text-slate-500 whitespace-nowrap">
                          {formatDate(u.createdAt)}
                        </td>
                        <td className="px-4 py-3.5 whitespace-nowrap">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              disabled={selfRow}
                              onClick={() =>
                                setConfirmState({ type: "role", target: u })
                              }
                              title={
                                selfRow
                                  ? "Cannot modify your own role"
                                  : u.role === "admin"
                                    ? "Make User"
                                    : "Make Admin"
                              }
                              className="px-2.5 py-1 rounded-lg text-[11px] font-semibold border border-slate-200 text-slate-700 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                            >
                              {u.role === "admin" ? "Make User" : "Make Admin"}
                            </button>

                            <button
                              type="button"
                              disabled={selfRow}
                              onClick={() =>
                                setConfirmState({ type: "status", target: u })
                              }
                              title={
                                selfRow
                                  ? "Cannot block yourself"
                                  : u.isBlocked
                                    ? "Unblock user"
                                    : "Block user"
                              }
                              className="px-2.5 py-1 rounded-lg text-[11px] font-semibold border border-slate-200 text-slate-700 hover:bg-amber-50 hover:text-amber-700 hover:border-amber-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                            >
                              {u.isBlocked ? "Unblock" : "Block"}
                            </button>

                            <button
                              type="button"
                              disabled={selfRow}
                              onClick={() =>
                                setConfirmState({ type: "delete", target: u })
                              }
                              title={
                                selfRow
                                  ? "Cannot delete yourself"
                                  : "Delete user"
                              }
                              className="p-1.5 rounded-lg text-slate-500 hover:text-rose-700 hover:bg-rose-50 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Security Confirmation Modal */}
      {confirmState && confirmText && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            aria-hidden="true"
            onClick={() => setConfirmState(null)}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-[2px]"
          />
          <div className="relative z-10 w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-start gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  confirmText.danger
                    ? "bg-rose-50 text-rose-600"
                    : "bg-blue-50 text-blue-600"
                }`}
              >
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-950">
                  {confirmText.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  {confirmText.body}
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setConfirmState(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={executeConfirmed}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white cursor-pointer ${
                  confirmText.danger
                    ? "bg-rose-600 hover:bg-rose-700"
                    : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                {busy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                {confirmText.btn}
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default ManageUsers;
