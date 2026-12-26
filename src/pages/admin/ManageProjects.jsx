import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  FolderKanban,
  Plus,
  ExternalLink,
  Pencil,
  Trash2,
  X,
  Loader2,
  Star,
  Image as ImageIcon,
} from "lucide-react";
import api from "../../api/axios";
import AdminLayout from "../../components/admin/AdminLayout";
import ImageUploadField from "../../components/common/ImageUploadField";

const CATEGORIES = [
  "All",
  "Web Development",
  "Mobile App",
  "AI & ML",
  "E-commerce",
  "UI/UX",
  "CRM/ERP",
];

const FORM_CATEGORIES = CATEGORIES.slice(1);

const STATUS_OPTIONS = [
  { value: "all", label: "All Status" },
  { value: "live", label: "Live" },
  { value: "in_progress", label: "In Progress" },
  { value: "under_review", label: "Under Review" },
  { value: "completed", label: "Completed" },
  { value: "draft", label: "Draft" },
];

const statusLabel = (value) =>
  STATUS_OPTIONS.find((s) => s.value === value)?.label || value;

const statusBadge = (status) => {
  if (status === "live")
    return "bg-emerald-50 text-emerald-700 border-emerald-200";
  if (status === "in_progress")
    return "bg-blue-50 text-blue-700 border-blue-200";
  if (status === "under_review")
    return "bg-amber-50 text-amber-700 border-amber-200";
  if (status === "completed")
    return "bg-emerald-50 text-emerald-700 border-emerald-200";
  return "bg-slate-100 text-slate-600 border-slate-200";
};

const toSlug = (text) =>
  String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const EMPTY_FORM = {
  title: "",
  slug: "",
  category: "Web Development",
  clientName: "",
  clientId: "",
  shortDescription: "",
  fullDescription: "",
  imageUrl: "",
  techStack: "",
  liveUrl: "",
  githubUrl: "",
  figmaUrl: "",
  docsUrl: "",
  status: "live",
  progress: 0,
  startDate: "",
  deliveryDate: "",
  completionDate: "",
  latestUpdate: "",
  milestones: "",
  isFeatured: false,
};

const GitHubSmallIcon = () => (
  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
  </svg>
);

const ManageProjects = () => {
  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [statusFilter, setStatusFilter] = useState("all");

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let ignore = false;
    Promise.allSettled([
      api.get("/projects/admin/all"),
      api.get("/users"),
    ])
      .then(([projRes, usersRes]) => {
        if (ignore) return;
        if (projRes.status === "fulfilled") {
          setProjects(projRes.value.data?.projects || []);
        } else {
          toast.error(
            projRes.reason?.response?.data?.message ||
              "Could not load projects."
          );
        }
        if (usersRes.status === "fulfilled") {
          setClients(
            (usersRes.value.data?.users || []).filter((u) => u.role === "user")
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

  const openAddDrawer = () => {
    setEditingId(null);
    setSlugTouched(false);
    setForm(EMPTY_FORM);
    setDrawerOpen(true);
  };

  const openEditDrawer = (project) => {
    setEditingId(project._id);
    setSlugTouched(true);
    setForm({
      title: project.title || "",
      slug: project.slug || "",
      category: project.category || "Web Development",
      clientName: project.clientName || "",
      clientId: project.clientId?._id || project.clientId || "",
      shortDescription: project.shortDescription || "",
      fullDescription: project.fullDescription || "",
      imageUrl: project.imageUrl || "",
      techStack: (project.techStack || []).join(", "),
      liveUrl: project.liveUrl || "",
      githubUrl: project.githubUrl || "",
      figmaUrl: project.figmaUrl || "",
      docsUrl: project.docsUrl || "",
      status: project.status || "live",
      progress: Number(project.progress) || 0,
      startDate: project.startDate ? String(project.startDate).slice(0, 10) : "",
      deliveryDate: project.deliveryDate
        ? String(project.deliveryDate).slice(0, 10)
        : "",
      completionDate: project.completionDate || "",
      latestUpdate: project.latestUpdate || "",
      milestones: (project.milestones || [])
        .map((m) => `${m.isDone ? "[x]" : "[ ]"} ${m.title}`)
        .join("\n"),
      isFeatured: Boolean(project.isFeatured),
    });
    setDrawerOpen(true);
  };

  const handleField = (name, value) => {
    setForm((prev) => {
      const next = { ...prev, [name]: value };
      if (name === "title" && !slugTouched) {
        next.slug = toSlug(value);
      }
      return next;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.shortDescription.trim()) {
      toast.error("Project title and short summary are required.");
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        const res = await api.put(`/projects/${editingId}`, form);
        const updated = res.data?.project;
        setProjects((prev) =>
          prev.map((p) => (p._id === updated._id ? updated : p))
        );
        toast.success("Project updated!");
      } else {
        const res = await api.post("/projects", form);
        setProjects((prev) => [res.data.project, ...prev]);
        toast.success("Project added!");
      }
      setDrawerOpen(false);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not save project.");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleFeatured = async (project) => {
    const nextVal = !project.isFeatured;
    try {
      const res = await api.put(`/projects/${project._id}`, {
        isFeatured: nextVal,
      });
      const updated = res.data?.project;
      setProjects((prev) =>
        prev.map((p) => (p._id === updated._id ? updated : p))
      );
      toast.success(nextVal ? "Marked as Featured!" : "Removed from Featured.");
    } catch {
      toast.error("Could not update featured status.");
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await api.delete(`/projects/${deleteTarget._id}`);
      setProjects((prev) => prev.filter((p) => p._id !== deleteTarget._id));
      setDeleteTarget(null);
      toast.success("Project deleted.");
    } catch {
      toast.error("Could not delete project.");
    } finally {
      setDeleting(false);
    }
  };

  const q = search.trim().toLowerCase();
  const filtered = projects.filter((p) => {
    const matchCat = category === "All" || p.category === category;
    const matchStatus = statusFilter === "all" || p.status === statusFilter;
    const matchQuery =
      !q ||
      p.title?.toLowerCase().includes(q) ||
      p.shortDescription?.toLowerCase().includes(q) ||
      p.techStack?.some((t) => t.toLowerCase().includes(q));
    return matchCat && matchStatus && matchQuery;
  });

  return (
    <AdminLayout
      title="Manage Projects"
      searchValue={search}
      onSearchChange={setSearch}
      searchPlaceholder="Search by project title or tech stack..."
    >
      <div className="space-y-5">
        {/* Top Action Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <h2 className="text-base font-bold text-slate-900">All Projects</h2>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold text-blue-700">
              {projects.length} Project{projects.length === 1 ? "" : "s"}
            </span>
          </div>

          <button
            type="button"
            onClick={openAddDrawer}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add New Project
          </button>
        </div>

        {/* Category Pills + Status Dropdown */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  category === cat
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white text-slate-600 border-slate-200 hover:border-blue-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
            className="w-fit rounded-xl bg-white border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-blue-500 cursor-pointer"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Projects Table */}
        <div className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden">
          {loading ? (
            <div className="py-14 flex items-center justify-center gap-2 text-sm text-slate-500">
              <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
              Loading projects...
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-14 px-4 text-center space-y-3">
              <FolderKanban className="w-10 h-10 text-slate-300 mx-auto" />
              <div>
                <p className="text-sm font-bold text-slate-800">
                  {projects.length === 0
                    ? "No projects added yet"
                    : "No projects match your filter"}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Click &ldquo;+ Add New Project&rdquo; to publish your first portfolio entry.
                </p>
              </div>
              {projects.length === 0 && (
                <button
                  type="button"
                  onClick={openAddDrawer}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add First Project
                </button>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F8FAFC] text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <tr>
                    <th className="px-4 py-3.5">Project</th>
                    <th className="px-4 py-3.5">Category</th>
                    <th className="px-4 py-3.5">Tech Stack</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5">Featured</th>
                    <th className="px-4 py-3.5">Links</th>
                    <th className="px-4 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((project) => (
                    <tr key={project._id} className="hover:bg-[#F8FAFC]/80">
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3 min-w-[220px]">
                          {project.imageUrl ? (
                            <img
                              src={project.imageUrl}
                              alt={project.title}
                              className="w-12 h-9 rounded-lg object-cover border border-slate-200 shrink-0"
                            />
                          ) : (
                            <div className="w-12 h-9 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 shrink-0">
                              <ImageIcon className="w-4 h-4" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="font-semibold text-slate-900 truncate">
                              {project.title}
                            </p>
                            <p className="text-xs text-slate-500 truncate max-w-[220px]">
                              {project.shortDescription}
                            </p>
                            {project.clientId?.name && (
                              <span className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[10.5px] font-semibold">
                                Client: {project.clientId.name} · {project.progress || 0}%
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-medium">
                          {project.category}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex flex-wrap gap-1 max-w-[180px]">
                          {(project.techStack || []).slice(0, 3).map((t) => (
                            <span
                              key={t}
                              className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[11px] font-medium"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold border ${statusBadge(
                            project.status
                          )}`}
                        >
                          {statusLabel(project.status)}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <button
                          type="button"
                          onClick={() => handleToggleFeatured(project)}
                          aria-label="Toggle featured"
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors cursor-pointer ${
                            project.isFeatured
                              ? "bg-amber-50 text-amber-700 border-amber-200"
                              : "bg-white text-slate-400 border-slate-200 hover:border-amber-300"
                          }`}
                        >
                          <Star
                            className={`w-3 h-3 ${
                              project.isFeatured ? "fill-amber-400 text-amber-500" : ""
                            }`}
                          />
                          {project.isFeatured ? "On" : "Off"}
                        </button>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <div className="flex items-center gap-1.5">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              title="Live Demo"
                              className="p-1.5 rounded-lg text-slate-500 hover:text-blue-700 hover:bg-blue-50"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              title="GitHub"
                              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100"
                            >
                              <GitHubSmallIcon />
                            </a>
                          )}
                          {!project.liveUrl && !project.githubUrl && (
                            <span className="text-xs text-slate-400">—</span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => openEditDrawer(project)}
                            title="Edit project"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-blue-700 hover:bg-blue-50 cursor-pointer"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(project)}
                            title="Delete project"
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
          <aside className="relative w-full max-w-lg bg-white h-full shadow-2xl z-10 flex flex-col">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-950">
                {editingId ? "Edit Project" : "Add New Project"}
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
              onSubmit={handleSubmit}
              className="flex-1 overflow-y-auto p-6 space-y-4 text-sm"
            >
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Project Title <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => handleField("title", e.target.value)}
                  placeholder="e.g. NexMart Delivery App"
                  className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 focus:bg-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Slug
                  </label>
                  <input
                    type="text"
                    value={form.slug}
                    onChange={(e) => {
                      setSlugTouched(true);
                      handleField("slug", e.target.value);
                    }}
                    placeholder="nexmart-delivery-app"
                    className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 text-xs focus:bg-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => handleField("category", e.target.value)}
                    className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 focus:bg-white focus:outline-none focus:border-blue-500"
                  >
                    {FORM_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Client Name
                  </label>
                  <input
                    type="text"
                    value={form.clientName}
                    onChange={(e) => handleField("clientName", e.target.value)}
                    placeholder="Internal / Company"
                    className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 focus:bg-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Completion Date
                  </label>
                  <input
                    type="text"
                    value={form.completionDate}
                    onChange={(e) =>
                      handleField("completionDate", e.target.value)
                    }
                    placeholder="Dec 2026"
                    className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 focus:bg-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Short Summary <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={2}
                  required
                  value={form.shortDescription}
                  onChange={(e) =>
                    handleField("shortDescription", e.target.value)
                  }
                  placeholder="1–2 crisp lines for the portfolio card..."
                  className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 focus:bg-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Full Description / Case Study (Optional)
                </label>
                <textarea
                  rows={3}
                  value={form.fullDescription}
                  onChange={(e) =>
                    handleField("fullDescription", e.target.value)
                  }
                  placeholder="Challenge, architecture, and business outcome..."
                  className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 focus:bg-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <ImageUploadField
                label="Cover Image"
                value={form.imageUrl}
                onChange={(url) => handleField("imageUrl", url)}
                endpoint="/upload/image"
                shape="cover"
                maxSizeMB={5}
                placeholder="https://..."
              />

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Tech Stack (comma-separated)
                </label>
                <input
                  type="text"
                  value={form.techStack}
                  onChange={(e) => handleField("techStack", e.target.value)}
                  placeholder="React, Node.js, MongoDB, Tailwind"
                  className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 focus:bg-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Live Project URL
                  </label>
                  <input
                    type="url"
                    value={form.liveUrl}
                    onChange={(e) => handleField("liveUrl", e.target.value)}
                    placeholder="https://..."
                    className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 focus:bg-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    GitHub Repo URL
                  </label>
                  <input
                    type="url"
                    value={form.githubUrl}
                    onChange={(e) => handleField("githubUrl", e.target.value)}
                    placeholder="https://github.com/..."
                    className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 focus:bg-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-center">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) => handleField("status", e.target.value)}
                    className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 focus:bg-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="live">Live</option>
                    <option value="in_progress">In Progress</option>
                    <option value="under_review">Under Review</option>
                    <option value="completed">Completed</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>

                <label className="flex items-center gap-2.5 pt-5 cursor-pointer text-xs font-bold text-slate-800">
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={(e) =>
                      handleField("isFeatured", e.target.checked)
                    }
                    className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  Show on Home Page (Featured)
                </label>
              </div>

              {/* Assign to Client (User Dashboard) */}
              <div className="pt-4 border-t border-slate-200 space-y-3.5">
                <div>
                  <h3 className="text-xs font-bold text-blue-700 uppercase tracking-wider">
                    Assign to Client (User Dashboard)
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Select a registered user to show live progress, milestones, and links in their{" "}
                    <span className="font-semibold">/dashboard/projects</span>.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Assigned Client Account
                    </label>
                    <select
                      value={form.clientId}
                      onChange={(e) => handleField("clientId", e.target.value)}
                      className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 text-xs focus:bg-white focus:outline-none focus:border-blue-500"
                    >
                      <option value="">— Not assigned (Portfolio only) —</option>
                      {clients.map((u) => (
                        <option key={u._id} value={u._id}>
                          {u.name} ({u.email})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Progress (%)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={form.progress}
                      onChange={(e) => handleField("progress", e.target.value)}
                      placeholder="0 - 100"
                      className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 text-xs focus:bg-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Start Date
                    </label>
                    <input
                      type="date"
                      value={form.startDate}
                      onChange={(e) => handleField("startDate", e.target.value)}
                      className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 text-xs focus:bg-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Expected Delivery Date
                    </label>
                    <input
                      type="date"
                      value={form.deliveryDate}
                      onChange={(e) =>
                        handleField("deliveryDate", e.target.value)
                      }
                      className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 text-xs focus:bg-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Figma Design URL
                    </label>
                    <input
                      type="url"
                      value={form.figmaUrl}
                      onChange={(e) => handleField("figmaUrl", e.target.value)}
                      placeholder="https://figma.com/..."
                      className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 text-xs focus:bg-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Drive Docs / Files URL
                    </label>
                    <input
                      type="url"
                      value={form.docsUrl}
                      onChange={(e) => handleField("docsUrl", e.target.value)}
                      placeholder="https://drive.google.com/..."
                      className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 text-xs focus:bg-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Latest Admin Update (Shown to client)
                  </label>
                  <textarea
                    rows={2}
                    value={form.latestUpdate}
                    onChange={(e) =>
                      handleField("latestUpdate", e.target.value)
                    }
                    placeholder="e.g. Payment gateway integration complete, please review."
                    className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 text-xs focus:bg-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Milestones (one per line; start with{" "}
                    <code className="px-1 py-0.5 rounded bg-slate-100 text-blue-700">
                      [x]
                    </code>{" "}
                    if done)
                  </label>
                  <textarea
                    rows={4}
                    value={form.milestones}
                    onChange={(e) => handleField("milestones", e.target.value)}
                    placeholder={`[x] UI/UX Design\n[x] Backend API\n[ ] Frontend Testing\n[ ] Final Deployment`}
                    className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 text-xs font-mono focus:bg-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 cursor-pointer"
                >
                  {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  {editingId ? "Save Changes" : "Publish Project"}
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
              Delete &ldquo;{deleteTarget.title}&rdquo;?
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              This will permanently remove the project from MongoDB and your
              public portfolio.
            </p>
            <div className="flex items-center justify-end gap-2 pt-1">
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

export default ManageProjects;
