import { useEffect, useState, useRef } from "react";
import toast from "react-hot-toast";
import {
  BookOpen,
  Plus,
  ExternalLink,
  Pencil,
  Trash2,
  Loader2,
  Star,
  Image as ImageIcon,
  ArrowLeft,
  Eye,
} from "lucide-react";
import api from "../../api/axios";
import AdminLayout from "../../components/admin/AdminLayout";
import ImageUploadField from "../../components/common/ImageUploadField";

const CATEGORIES = [
  "All",
  "Web Development",
  "Mobile Apps",
  "AI & ML",
  "Cloud & DevOps",
  "Tech Guides",
];

const FORM_CATEGORIES = CATEGORIES.slice(1);

const toSlug = (text) =>
  String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const formatDate = (iso) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const EMPTY_FORM = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  coverImage: "",
  category: "Web Development",
  tags: "",
  author: "Sernite Team",
  readTime: "5 min read",
  status: "published",
  isFeatured: false,
};

const ManageBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [statusFilter, setStatusFilter] = useState("all");

  // Editor state ('list' | 'editor')
  const [mode, setMode] = useState("list");
  const [editingId, setEditingId] = useState(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const contentRef = useRef(null);

  useEffect(() => {
    let ignore = false;
    api
      .get("/blogs/admin")
      .then((res) => {
        if (!ignore) setBlogs(res.data?.blogs || []);
      })
      .catch((err) => {
        if (!ignore) {
          toast.error(err.response?.data?.message || "Could not load blogs.");
        }
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, []);

  const openNewEditor = () => {
    setEditingId(null);
    setSlugTouched(false);
    setForm(EMPTY_FORM);
    setMode("editor");
  };

  const openEditEditor = (blog) => {
    setEditingId(blog._id);
    setSlugTouched(true);
    setForm({
      title: blog.title || "",
      slug: blog.slug || "",
      excerpt: blog.excerpt || "",
      content: blog.content || "",
      coverImage: blog.coverImage || "",
      category: blog.category || "Web Development",
      tags: (blog.tags || []).join(", "),
      author: blog.author || "Sernite Team",
      readTime: blog.readTime || "5 min read",
      status: blog.status || "draft",
      isFeatured: Boolean(blog.isFeatured),
    });
    setMode("editor");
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

  const insertSnippet = (snippet) => {
    const el = contentRef.current;
    if (!el) {
      handleField("content", `${form.content}${snippet}`);
      return;
    }
    const start = el.selectionStart ?? form.content.length;
    const end = el.selectionEnd ?? form.content.length;
    const next =
      form.content.slice(0, start) + snippet + form.content.slice(end);
    handleField("content", next);
  };

  const handleSave = async (targetStatus) => {
    if (!form.title.trim() || !form.excerpt.trim() || !form.content.trim()) {
      toast.error("Title, short excerpt, and main content are required.");
      return;
    }
    setSaving(true);
    try {
      const payload = { ...form, status: targetStatus };
      if (editingId) {
        const res = await api.put(`/blogs/${editingId}`, payload);
        const updated = res.data?.blog;
        setBlogs((prev) =>
          prev.map((b) => (b._id === updated._id ? updated : b))
        );
        toast.success(
          targetStatus === "published" ? "Blog published!" : "Saved as draft!"
        );
      } else {
        const res = await api.post("/blogs", payload);
        setBlogs((prev) => [res.data.blog, ...prev]);
        toast.success(
          targetStatus === "published" ? "Blog published!" : "Saved as draft!"
        );
      }
      setMode("list");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not save blog.");
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await api.delete(`/blogs/${deleteTarget._id}`);
      setBlogs((prev) => prev.filter((b) => b._id !== deleteTarget._id));
      setDeleteTarget(null);
      toast.success("Blog deleted.");
    } catch {
      toast.error("Could not delete blog.");
    } finally {
      setDeleting(false);
    }
  };

  const draftsCount = blogs.filter((b) => b.status === "draft").length;
  const q = search.trim().toLowerCase();
  const filtered = blogs.filter((b) => {
    const matchCat = category === "All" || b.category === category;
    const matchStatus = statusFilter === "all" || b.status === statusFilter;
    const matchQuery =
      !q ||
      b.title?.toLowerCase().includes(q) ||
      b.author?.toLowerCase().includes(q) ||
      b.tags?.some((t) => t.toLowerCase().includes(q));
    return matchCat && matchStatus && matchQuery;
  });

  if (mode === "editor") {
    return (
      <AdminLayout
        title={editingId ? "Edit Blog Article" : "Write New Blog"}
      >
        <div className="space-y-5">
          <button
            type="button"
            onClick={() => setMode("list")}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-700 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Blogs
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column (~70% Writing Area) */}
            <div className="lg:col-span-8 rounded-2xl bg-white border border-slate-200/80 p-6 space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Blog Title <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => handleField("title", e.target.value)}
                  placeholder="Write a clear, compelling article title..."
                  className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-4 py-3 text-lg font-bold text-slate-950 focus:bg-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Short Excerpt / Summary <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={2}
                  value={form.excerpt}
                  onChange={(e) => handleField("excerpt", e.target.value)}
                  placeholder="2–3 crisp lines shown on the Blog Listing card..."
                  className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <label className="text-xs font-bold text-slate-700">
                    Main Content (Markdown / HTML){" "}
                    <span className="text-rose-500">*</span>
                  </label>
                  <div className="flex flex-wrap gap-1">
                    {[
                      { label: "H2", snippet: "\n## Section Heading\n" },
                      { label: "Bold", snippet: "**bold text**" },
                      { label: "Italic", snippet: "*italic text*" },
                      { label: "List", snippet: "\n- Point 1\n- Point 2\n" },
                      {
                        label: "Code",
                        snippet: "\n```js\nconsole.log('Sernite');\n```\n",
                      },
                      { label: "Link", snippet: "[link text](https://example.com)" },
                    ].map((btn) => (
                      <button
                        key={btn.label}
                        type="button"
                        onClick={() => insertSnippet(btn.snippet)}
                        className="px-2 py-1 rounded-md bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-[11px] font-semibold text-slate-600 cursor-pointer"
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  ref={contentRef}
                  rows={14}
                  value={form.content}
                  onChange={(e) => handleField("content", e.target.value)}
                  placeholder="Write your full article content here..."
                  className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-4 py-3 text-sm font-mono text-slate-900 leading-relaxed focus:bg-white focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Right Column (~30% Publishing Sidebar) */}
            <div className="lg:col-span-4 space-y-5">
              <div className="rounded-2xl bg-white border border-slate-200/80 p-5 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Publish Controls
                </h3>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSave("published")}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 cursor-pointer"
                >
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  {editingId ? "Update & Publish" : "Publish Article"}
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSave("draft")}
                  className="w-full px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 cursor-pointer"
                >
                  Save as Draft
                </button>

                <label className="flex items-center gap-2 pt-2 text-xs font-bold text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={(e) =>
                      handleField("isFeatured", e.target.checked)
                    }
                    className="w-4 h-4 rounded border-slate-300 text-blue-600"
                  />
                  Featured in Blog Hero
                </label>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200/80 p-5 space-y-3.5 text-sm">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    URL Slug
                  </label>
                  <input
                    type="text"
                    value={form.slug}
                    onChange={(e) => {
                      setSlugTouched(true);
                      handleField("slug", e.target.value);
                    }}
                    placeholder="mern-scaling-guide"
                    className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3 py-2 text-xs focus:bg-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => handleField("category", e.target.value)}
                    className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3 py-2 text-xs focus:bg-white focus:outline-none focus:border-blue-500"
                  >
                    {FORM_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <ImageUploadField
                  label="Cover Image"
                  value={form.coverImage}
                  onChange={(url) => handleField("coverImage", url)}
                  endpoint="/upload/image"
                  shape="cover"
                  maxSizeMB={5}
                  placeholder="https://..."
                />

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Tags (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={form.tags}
                    onChange={(e) => handleField("tags", e.target.value)}
                    placeholder="React, NodeJS, MongoDB"
                    className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3 py-2 text-xs focus:bg-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Author
                    </label>
                    <input
                      type="text"
                      value={form.author}
                      onChange={(e) => handleField("author", e.target.value)}
                      className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3 py-2 text-xs focus:bg-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Read Time
                    </label>
                    <input
                      type="text"
                      value={form.readTime}
                      onChange={(e) => handleField("readTime", e.target.value)}
                      placeholder="5 min read"
                      className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3 py-2 text-xs focus:bg-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout
      title="Manage Blogs"
      searchValue={search}
      onSearchChange={setSearch}
      searchPlaceholder="Search by title, author, or tags..."
    >
      <div className="space-y-5">
        {/* Top Action Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <h2 className="text-base font-bold text-slate-900">All Articles</h2>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold text-blue-700">
              {blogs.length} Post{blogs.length === 1 ? "" : "s"} · {draftsCount}{" "}
              Draft{draftsCount === 1 ? "" : "s"}
            </span>
          </div>

          <button
            type="button"
            onClick={openNewEditor}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Write New Blog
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
            aria-label="Filter by blog status"
            className="w-fit rounded-xl bg-white border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-blue-500 cursor-pointer"
          >
            <option value="all">All Status</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>

        {/* Blogs Table */}
        <div className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden">
          {loading ? (
            <div className="py-14 flex items-center justify-center gap-2 text-sm text-slate-500">
              <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
              Loading blogs...
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-14 px-4 text-center space-y-3">
              <BookOpen className="w-10 h-10 text-slate-300 mx-auto" />
              <div>
                <p className="text-sm font-bold text-slate-800">
                  {blogs.length === 0
                    ? "No blog articles yet"
                    : "No articles match your filter"}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Click &ldquo;+ Write New Blog&rdquo; to publish your first article.
                </p>
              </div>
              {blogs.length === 0 && (
                <button
                  type="button"
                  onClick={openNewEditor}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Write First Blog
                </button>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F8FAFC] text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <tr>
                    <th className="px-4 py-3.5">Article</th>
                    <th className="px-4 py-3.5">Category</th>
                    <th className="px-4 py-3.5">Author</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5">Date &amp; Read</th>
                    <th className="px-4 py-3.5">Views</th>
                    <th className="px-4 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((blog) => (
                    <tr key={blog._id} className="hover:bg-[#F8FAFC]/80">
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3 min-w-[240px]">
                          {blog.coverImage ? (
                            <img
                              src={blog.coverImage}
                              alt={blog.title}
                              className="w-16 aspect-video rounded-lg object-cover border border-slate-200 shrink-0"
                            />
                          ) : (
                            <div className="w-16 aspect-video rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 shrink-0">
                              <ImageIcon className="w-4 h-4" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="font-semibold text-slate-900 truncate max-w-[230px] flex items-center gap-1">
                              {blog.isFeatured && (
                                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500 shrink-0" />
                              )}
                              <span className="truncate">{blog.title}</span>
                            </p>
                            <p className="text-[11px] text-slate-400 truncate max-w-[230px]">
                              /blogs/{blog.slug}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-medium">
                          {blog.category}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-slate-700 whitespace-nowrap">
                        {blog.author}
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold border capitalize ${
                            blog.status === "published"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : "bg-amber-50 text-amber-700 border-amber-200"
                          }`}
                        >
                          {blog.status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-xs whitespace-nowrap">
                        <p className="text-slate-700">
                          {formatDate(blog.createdAt)}
                        </p>
                        <p className="text-slate-400">{blog.readTime}</p>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-slate-600 tabular-nums">
                        <span className="inline-flex items-center gap-1">
                          <Eye className="w-3.5 h-3.5 text-slate-400" />
                          {blog.views || 0}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center justify-end gap-1">
                          {blog.status === "published" && (
                            <a
                              href={`/blogs/${blog.slug}`}
                              target="_blank"
                              rel="noreferrer"
                              title="View Live"
                              className="p-1.5 rounded-lg text-slate-500 hover:text-blue-700 hover:bg-blue-50"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => openEditEditor(blog)}
                            title="Edit blog"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-blue-700 hover:bg-blue-50 cursor-pointer"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(blog)}
                            title="Delete blog"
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
              This will permanently remove the article from MongoDB and your
              public blog.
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

export default ManageBlogs;
