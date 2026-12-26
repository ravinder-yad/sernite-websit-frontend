import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  MessageSquareQuote,
  Plus,
  Pencil,
  Trash2,
  X,
  Star,
  Loader2,
} from "lucide-react";
import api from "../../api/axios";
import AdminLayout from "../../components/admin/AdminLayout";
import ImageUploadField from "../../components/common/ImageUploadField";

const STATUS_TABS = ["all", "approved", "pending", "hidden"];
const SERVICES = [
  "Web Development",
  "Mobile Apps",
  "Software Development",
  "AI & ML",
  "Cloud & DevOps",
  "UI/UX Design",
  "E-commerce",
  "CRM & ERP",
];

const statusBadge = (status) => {
  if (status === "approved")
    return "bg-emerald-50 text-emerald-700 border-emerald-200";
  if (status === "pending")
    return "bg-amber-50 text-amber-700 border-amber-200";
  return "bg-slate-100 text-slate-500 border-slate-200";
};

const getInitials = (name = "C") =>
  name
    .split(" ")
    .filter(Boolean)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const EMPTY_FORM = {
  clientName: "",
  role: "",
  company: "",
  avatarUrl: "",
  rating: 5,
  service: "Web Development",
  message: "",
  status: "approved",
  isFeatured: false,
};

const ManageTestimonials = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [ratingFilter, setRatingFilter] = useState("all");

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let ignore = false;
    api
      .get("/testimonials/admin")
      .then((res) => {
        if (!ignore) setItems(res.data?.testimonials || []);
      })
      .catch((err) => {
        if (!ignore) {
          toast.error(
            err.response?.data?.message || "Could not load testimonials."
          );
        }
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, []);

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setDrawerOpen(true);
  };

  const openEdit = (t) => {
    setEditingId(t._id);
    setForm({
      clientName: t.clientName || "",
      role: t.role || "",
      company: t.company || "",
      avatarUrl: t.avatarUrl || "",
      rating: Number(t.rating) || 5,
      service: t.service || "Web Development",
      message: t.message || "",
      status: t.status || "approved",
      isFeatured: Boolean(t.isFeatured),
    });
    setDrawerOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.clientName.trim() || !form.message.trim()) {
      toast.error("Client name and review message are required.");
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        const res = await api.put(`/testimonials/${editingId}`, form);
        const updated = res.data?.testimonial;
        setItems((prev) =>
          prev.map((t) => (t._id === updated._id ? updated : t))
        );
        toast.success("Testimonial updated!");
      } else {
        const res = await api.post("/testimonials/admin", form);
        setItems((prev) => [res.data.testimonial, ...prev]);
        toast.success("Testimonial added!");
      }
      setDrawerOpen(false);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not save testimonial.");
    } finally {
      setSaving(false);
    }
  };

  const handleQuickStatus = async (item, status) => {
    try {
      const res = await api.put(`/testimonials/${item._id}`, { status });
      const updated = res.data?.testimonial;
      setItems((prev) =>
        prev.map((t) => (t._id === updated._id ? updated : t))
      );
      toast.success(`Review marked as ${status}`);
    } catch {
      toast.error("Could not update status.");
    }
  };

  const handleToggleFeatured = async (item) => {
    const nextVal = !item.isFeatured;
    try {
      const res = await api.put(`/testimonials/${item._id}`, {
        isFeatured: nextVal,
      });
      const updated = res.data?.testimonial;
      setItems((prev) =>
        prev.map((t) => (t._id === updated._id ? updated : t))
      );
      toast.success(nextVal ? "Featured on Home!" : "Removed from Featured.");
    } catch {
      toast.error("Could not update featured state.");
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await api.delete(`/testimonials/${deleteTarget._id}`);
      setItems((prev) => prev.filter((t) => t._id !== deleteTarget._id));
      setDeleteTarget(null);
      toast.success("Testimonial deleted.");
    } catch {
      toast.error("Could not delete testimonial.");
    } finally {
      setDeleting(false);
    }
  };

  const approvedCount = items.filter((t) => t.status === "approved").length;
  const pendingCount = items.filter((t) => t.status === "pending").length;

  const q = search.trim().toLowerCase();
  const filtered = items.filter((t) => {
    const matchStatus = statusFilter === "all" || t.status === statusFilter;
    const matchRating =
      ratingFilter === "all" || Number(t.rating) === Number(ratingFilter);
    const matchQuery =
      !q ||
      t.clientName?.toLowerCase().includes(q) ||
      t.company?.toLowerCase().includes(q) ||
      t.message?.toLowerCase().includes(q);
    return matchStatus && matchRating && matchQuery;
  });

  return (
    <AdminLayout
      title="Manage Testimonials"
      searchValue={search}
      onSearchChange={setSearch}
      searchPlaceholder="Search client, company, or review..."
    >
      <div className="space-y-5">
        {/* Top Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <h2 className="text-base font-bold text-slate-900">
              Client Reviews
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold text-blue-700">
              {approvedCount} Approved · {pendingCount} Pending
            </span>
          </div>

          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add Testimonial
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {STATUS_TABS.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold capitalize border transition-colors cursor-pointer ${
                  statusFilter === st
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white text-slate-600 border-slate-200 hover:border-blue-300"
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <select
            value={ratingFilter}
            onChange={(e) => setRatingFilter(e.target.value)}
            aria-label="Filter by rating"
            className="w-fit rounded-xl bg-white border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-blue-500 cursor-pointer"
          >
            <option value="all">All Ratings</option>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
          </select>
        </div>

        {/* Testimonials Table */}
        <div className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden">
          {loading ? (
            <div className="py-14 flex items-center justify-center gap-2 text-sm text-slate-500">
              <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
              Loading testimonials...
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-14 px-4 text-center space-y-3">
              <MessageSquareQuote className="w-10 h-10 text-slate-300 mx-auto" />
              <div>
                <p className="text-sm font-bold text-slate-800">
                  {items.length === 0
                    ? "No testimonials added yet"
                    : "No reviews match your filter"}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Add client reviews here or approve reviews submitted from /testimonials.
                </p>
              </div>
              {items.length === 0 && (
                <button
                  type="button"
                  onClick={openAdd}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add First Review
                </button>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F8FAFC] text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <tr>
                    <th className="px-4 py-3.5">Client</th>
                    <th className="px-4 py-3.5">Review</th>
                    <th className="px-4 py-3.5">Rating</th>
                    <th className="px-4 py-3.5">Service</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5">Featured</th>
                    <th className="px-4 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((t) => (
                    <tr key={t._id} className="hover:bg-[#F8FAFC]/80">
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3 min-w-[180px]">
                          {t.avatarUrl ? (
                            <img
                              src={t.avatarUrl}
                              alt={t.clientName}
                              className="w-9 h-9 rounded-full object-cover border border-slate-200 shrink-0"
                            />
                          ) : (
                            <span className="w-9 h-9 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold flex items-center justify-center shrink-0">
                              {getInitials(t.clientName)}
                            </span>
                          )}
                          <div className="min-w-0">
                            <p className="font-semibold text-slate-900 truncate">
                              {t.clientName}
                            </p>
                            <p className="text-[11px] text-slate-500 truncate">
                              {[t.role, t.company].filter(Boolean).join(", ") ||
                                "Client"}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="text-xs text-slate-600 line-clamp-2 max-w-[260px]">
                          &ldquo;{t.message}&rdquo;
                        </p>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3, 4, 5].map((n) => (
                            <Star
                              key={n}
                              className={`w-3.5 h-3.5 ${
                                n <= t.rating
                                  ? "fill-amber-400 text-amber-400"
                                  : "text-slate-200"
                              }`}
                            />
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-medium">
                          {t.service}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <select
                          value={t.status}
                          onChange={(e) => handleQuickStatus(t, e.target.value)}
                          aria-label="Update review status"
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize border cursor-pointer focus:outline-none ${statusBadge(
                            t.status
                          )}`}
                        >
                          <option value="approved">Approved</option>
                          <option value="pending">Pending</option>
                          <option value="hidden">Hidden</option>
                        </select>
                      </td>
                      <td className="px-4 py-3.5">
                        <button
                          type="button"
                          onClick={() => handleToggleFeatured(t)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border cursor-pointer ${
                            t.isFeatured
                              ? "bg-amber-50 text-amber-700 border-amber-200"
                              : "bg-white text-slate-400 border-slate-200 hover:border-amber-300"
                          }`}
                        >
                          <Star
                            className={`w-3 h-3 ${
                              t.isFeatured
                                ? "fill-amber-400 text-amber-500"
                                : ""
                            }`}
                          />
                          {t.isFeatured ? "On" : "Off"}
                        </button>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => openEdit(t)}
                            title="Edit review"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-blue-700 hover:bg-blue-50 cursor-pointer"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(t)}
                            title="Delete review"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-rose-700 hover:bg-rose-50 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Add / Edit Slide-Over Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            aria-hidden="true"
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-[2px]"
          />
          <aside className="relative w-full max-w-md bg-white h-full shadow-2xl z-10 flex flex-col">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-950">
                {editingId ? "Edit Testimonial" : "Add Testimonial"}
              </h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleSave}
              className="flex-1 overflow-y-auto p-6 space-y-4 text-sm"
            >
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Client Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.clientName}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, clientName: e.target.value }))
                  }
                  placeholder="Rahul Sharma"
                  className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 focus:bg-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Role / Designation
                  </label>
                  <input
                    type="text"
                    value={form.role}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, role: e.target.value }))
                    }
                    placeholder="Founder / CEO"
                    className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 focus:bg-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Company / Project
                  </label>
                  <input
                    type="text"
                    value={form.company}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, company: e.target.value }))
                    }
                    placeholder="NexMart"
                    className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 focus:bg-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <ImageUploadField
                label="Client Photo"
                value={form.avatarUrl}
                onChange={(url) => setForm((p) => ({ ...p, avatarUrl: url }))}
                endpoint="/upload/image"
                shape="circle"
                maxSizeMB={5}
                placeholder="https://..."
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Rating
                  </label>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setForm((p) => ({ ...p, rating: n }))}
                        aria-label={`Rate ${n} stars`}
                        className="p-0.5 cursor-pointer"
                      >
                        <Star
                          className={`w-6 h-6 transition-colors ${
                            n <= form.rating
                              ? "fill-amber-400 text-amber-400"
                              : "text-slate-200 hover:text-amber-300"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Service Related
                  </label>
                  <select
                    value={form.service}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, service: e.target.value }))
                    }
                    className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3 py-2.5 focus:bg-white focus:outline-none focus:border-blue-500"
                  >
                    {SERVICES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Review Message / Quote <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, message: e.target.value }))
                  }
                  placeholder="Write what the client loved about working with Sernite..."
                  className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 focus:bg-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, status: e.target.value }))
                    }
                    className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3 py-2.5 focus:bg-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="approved">Approved</option>
                    <option value="pending">Pending</option>
                    <option value="hidden">Hidden</option>
                  </select>
                </div>

                <label className="flex items-center gap-2 pt-5 text-xs font-bold text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, isFeatured: e.target.checked }))
                    }
                    className="w-4 h-4 rounded border-slate-300 text-blue-600"
                  />
                  Show on Home Page
                </label>
              </div>

              <div className="pt-4 border-t border-slate-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 cursor-pointer"
                >
                  {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  {editingId ? "Save Changes" : "Add Review"}
                </button>
              </div>
            </form>
          </aside>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            aria-hidden="true"
            onClick={() => setDeleteTarget(null)}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-[2px]"
          />
          <div className="relative z-10 w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-slate-950">
              Delete review by &ldquo;{deleteTarget.clientName}&rdquo;?
            </h3>
            <p className="text-xs text-slate-500">
              This will permanently remove it from MongoDB and your website.
            </p>
            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={confirmDelete}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 cursor-pointer"
              >
                {deleting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default ManageTestimonials;
