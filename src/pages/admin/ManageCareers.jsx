import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  Briefcase,
  Users,
  Plus,
  Pencil,
  Trash2,
  X,
  ExternalLink,
  Mail,
  MessageCircle,
  Loader2,
  Send,
  Save,
} from "lucide-react";
import api from "../../api/axios";
import AdminLayout from "../../components/admin/AdminLayout";

const JOB_TYPES = ["Full-Time", "Part-Time", "Internship", "Contract"];
const WORK_MODES = ["Remote", "Hybrid", "On-site"];
const APP_STATUS_OPTIONS = [
  { value: "all", label: "All" },
  { value: "new", label: "New" },
  { value: "shortlisted", label: "Shortlisted" },
  { value: "interviewed", label: "Interviewed" },
  { value: "hired", label: "Hired" },
  { value: "rejected", label: "Rejected" },
];

const appStatusBadge = (status) => {
  if (status === "shortlisted")
    return "bg-amber-50 text-amber-700 border-amber-200";
  if (status === "interviewed")
    return "bg-indigo-50 text-indigo-700 border-indigo-200";
  if (status === "hired")
    return "bg-emerald-50 text-emerald-700 border-emerald-200";
  if (status === "rejected")
    return "bg-rose-50 text-rose-700 border-rose-200";
  return "bg-blue-50 text-blue-700 border-blue-200";
};

const whatsappUrl = (phone) => {
  const digits = String(phone || "").replace(/\D/g, "");
  if (!digits) return null;
  const normalized = digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me/${normalized}`;
};

const formatDate = (iso) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const EMPTY_JOB = {
  title: "",
  department: "Engineering",
  type: "Full-Time",
  workMode: "Remote",
  location: "Remote / Noida",
  salaryRange: "",
  experience: "0–2 Years",
  description: "",
  responsibilities: "",
  skills: "",
  deadline: "",
  isOpen: true,
};

const ManageCareers = () => {
  const [tab, setTab] = useState("jobs"); // 'jobs' | 'applications'
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Filters
  const [jobStatusFilter, setJobStatusFilter] = useState("all");
  const [appStatusFilter, setAppStatusFilter] = useState("all");
  const [appRoleFilter, setAppRoleFilter] = useState("all");

  // Job Drawer
  const [jobDrawerOpen, setJobDrawerOpen] = useState(false);
  const [editingJobId, setEditingJobId] = useState(null);
  const [jobForm, setJobForm] = useState(EMPTY_JOB);
  const [savingJob, setSavingJob] = useState(false);

  // Candidate Drawer
  const [selectedApp, setSelectedApp] = useState(null);
  const [appNoteDraft, setAppNoteDraft] = useState("");
  const [appStatusDraft, setAppStatusDraft] = useState("new");
  const [emailSubject, setEmailSubject] = useState("");
  const [emailMessage, setEmailMessage] = useState("");
  const [busyApp, setBusyApp] = useState(false);

  useEffect(() => {
    let ignore = false;
    Promise.all([api.get("/jobs/admin/all"), api.get("/applications")])
      .then(([jobsRes, appsRes]) => {
        if (ignore) return;
        setJobs(jobsRes.data?.jobs || []);
        setApplications(appsRes.data?.applications || []);
      })
      .catch((err) => {
        if (ignore) return;
        toast.error(err.response?.data?.message || "Could not load careers data.");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, []);

  const newAppCount = applications.filter((a) => a.status === "new").length;

  const openPostJob = () => {
    setEditingJobId(null);
    setJobForm(EMPTY_JOB);
    setJobDrawerOpen(true);
  };

  const openEditJob = (job) => {
    setEditingJobId(job._id);
    setJobForm({
      title: job.title || "",
      department: job.department || "Engineering",
      type: job.type || "Full-Time",
      workMode: job.workMode || "Remote",
      location: job.location || "",
      salaryRange: job.salaryRange || "",
      experience: job.experience || "",
      description: job.description || "",
      responsibilities: (job.responsibilities || []).join("\n"),
      skills: (job.skills || []).join(", "),
      deadline: job.deadline ? String(job.deadline).slice(0, 10) : "",
      isOpen: Boolean(job.isOpen),
    });
    setJobDrawerOpen(true);
  };

  const handleSaveJob = async (e) => {
    e.preventDefault();
    if (!jobForm.title.trim()) {
      toast.error("Job title is required.");
      return;
    }
    setSavingJob(true);
    try {
      if (editingJobId) {
        const res = await api.put(`/jobs/${editingJobId}`, jobForm);
        const updated = res.data?.job;
        setJobs((prev) =>
          prev.map((j) => (j._id === updated._id ? updated : j))
        );
        toast.success("Job updated!");
      } else {
        const res = await api.post("/jobs", jobForm);
        setJobs((prev) => [res.data.job, ...prev]);
        toast.success("Job posted!");
      }
      setJobDrawerOpen(false);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not save job.");
    } finally {
      setSavingJob(false);
    }
  };

  const handleToggleJobOpen = async (job) => {
    try {
      const res = await api.put(`/jobs/${job._id}`, { isOpen: !job.isOpen });
      const updated = res.data?.job;
      setJobs((prev) =>
        prev.map((j) => (j._id === updated._id ? updated : j))
      );
      toast.success(updated.isOpen ? "Job opened!" : "Job closed.");
    } catch {
      toast.error("Could not update job status.");
    }
  };

  const handleDeleteJob = async (id) => {
    try {
      await api.delete(`/jobs/${id}`);
      setJobs((prev) => prev.filter((j) => j._id !== id));
      toast.success("Job deleted.");
    } catch {
      toast.error("Could not delete job.");
    }
  };

  const jumpToJobApplicants = (jobId) => {
    setAppRoleFilter(jobId);
    setTab("applications");
  };

  const openCandidate = (app) => {
    setSelectedApp(app);
    setAppStatusDraft(app.status || "new");
    setAppNoteDraft(app.adminNote || "");
    setEmailSubject(`Update on your ${app.roleTitle} application — Sernite`);
    setEmailMessage("");
  };

  const handleQuickStatus = async (appId, status) => {
    try {
      const res = await api.patch(`/applications/${appId}`, { status });
      const updated = res.data?.application;
      setApplications((prev) =>
        prev.map((a) => (a._id === updated._id ? updated : a))
      );
      if (selectedApp?._id === appId) setSelectedApp(updated);
      toast.success(`Marked as ${status}`);
    } catch {
      toast.error("Could not update status.");
    }
  };

  const handleSaveAppMeta = async () => {
    if (!selectedApp) return;
    setBusyApp(true);
    try {
      const res = await api.patch(`/applications/${selectedApp._id}`, {
        status: appStatusDraft,
        adminNote: appNoteDraft,
      });
      const updated = res.data?.application;
      setSelectedApp(updated);
      setApplications((prev) =>
        prev.map((a) => (a._id === updated._id ? updated : a))
      );
      toast.success("Candidate details saved!");
    } catch {
      toast.error("Could not save notes.");
    } finally {
      setBusyApp(false);
    }
  };

  const handleSendCandidateEmail = async (e) => {
    e.preventDefault();
    if (!selectedApp || !emailMessage.trim()) return;
    setBusyApp(true);
    try {
      await api.post(`/applications/${selectedApp._id}/email`, {
        subject: emailSubject,
        message: emailMessage,
      });
      setEmailMessage("");
      toast.success("Email sent to candidate!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not send email.");
    } finally {
      setBusyApp(false);
    }
  };

  const q = search.trim().toLowerCase();
  const filteredJobs = jobs.filter((j) => {
    const matchStatus =
      jobStatusFilter === "all" ||
      (jobStatusFilter === "open" ? j.isOpen : !j.isOpen);
    const matchQuery =
      !q ||
      j.title?.toLowerCase().includes(q) ||
      j.department?.toLowerCase().includes(q);
    return matchStatus && matchQuery;
  });

  const filteredApps = applications.filter((a) => {
    const matchStatus =
      appStatusFilter === "all" || a.status === appStatusFilter;
    const matchRole =
      appRoleFilter === "all" ||
      String(a.jobId?._id || a.jobId || "") === appRoleFilter;
    const matchQuery =
      !q ||
      a.name?.toLowerCase().includes(q) ||
      a.email?.toLowerCase().includes(q) ||
      a.roleTitle?.toLowerCase().includes(q);
    return matchStatus && matchRole && matchQuery;
  });

  return (
    <AdminLayout
      title="Careers & Applications"
      searchValue={search}
      onSearchChange={setSearch}
      searchPlaceholder={
        tab === "jobs"
          ? "Search role title or department..."
          : "Search candidate name, email, role..."
      }
    >
      <div className="space-y-5">
        {/* Top Row: Tabs + Post Job Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="inline-flex rounded-xl bg-white border border-slate-200 p-1 w-fit">
            <button
              type="button"
              onClick={() => setTab("jobs")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                tab === "jobs"
                  ? "bg-blue-600 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              Job Posts ({jobs.length})
            </button>
            <button
              type="button"
              onClick={() => setTab("applications")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                tab === "applications"
                  ? "bg-blue-600 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              Applications ({applications.length})
              {newAppCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px] leading-none">
                  {newAppCount}
                </span>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={openPostJob}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Post New Job
          </button>
        </div>

        {/* Sub Filter Row */}
        {tab === "jobs" ? (
          <div className="flex flex-wrap items-center gap-1.5">
            {["all", "open", "closed"].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setJobStatusFilter(st)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold capitalize border transition-colors cursor-pointer ${
                  jobStatusFilter === st
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white text-slate-600 border-slate-200 hover:border-blue-300"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {APP_STATUS_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setAppStatusFilter(opt.value)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                    appStatusFilter === opt.value
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-white text-slate-600 border-slate-200 hover:border-blue-300"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <select
              value={appRoleFilter}
              onChange={(e) => setAppRoleFilter(e.target.value)}
              aria-label="Filter by job role"
              className="w-fit rounded-xl bg-white border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              <option value="all">All Roles</option>
              {jobs.map((j) => (
                <option key={j._id} value={j._id}>
                  {j.title}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Main Table */}
        <div className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden">
          {loading ? (
            <div className="py-14 flex items-center justify-center gap-2 text-sm text-slate-500">
              <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
              Loading careers data...
            </div>
          ) : tab === "jobs" ? (
            filteredJobs.length === 0 ? (
              <div className="py-14 text-center space-y-2">
                <Briefcase className="w-10 h-10 text-slate-300 mx-auto" />
                <p className="text-sm font-bold text-slate-800">
                  No job posts yet
                </p>
                <p className="text-xs text-slate-500">
                  Click &ldquo;+ Post New Job&rdquo; to publish an opening on the Careers page.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#F8FAFC] text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    <tr>
                      <th className="px-5 py-3.5">Job Title</th>
                      <th className="px-5 py-3.5">Type &amp; Mode</th>
                      <th className="px-5 py-3.5">Applicants</th>
                      <th className="px-5 py-3.5">Status</th>
                      <th className="px-5 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredJobs.map((job) => (
                      <tr key={job._id} className="hover:bg-[#F8FAFC]/80">
                        <td className="px-5 py-4">
                          <p className="font-semibold text-slate-900">
                            {job.title}
                          </p>
                          <p className="text-xs text-slate-500">
                            {job.department} · {job.location}
                          </p>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex flex-wrap gap-1.5">
                            <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[11px] font-semibold">
                              {job.type}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-medium">
                              {job.workMode}
                            </span>
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <button
                            type="button"
                            onClick={() => jumpToJobApplicants(job._id)}
                            className="text-xs font-bold text-blue-700 hover:underline cursor-pointer"
                          >
                            {job.applicantsCount || 0} Applicant
                            {job.applicantsCount === 1 ? "" : "s"}
                          </button>
                        </td>
                        <td className="px-5 py-4">
                          <button
                            type="button"
                            onClick={() => handleToggleJobOpen(job)}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-bold border cursor-pointer ${
                              job.isOpen
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                : "bg-slate-100 text-slate-500 border-slate-200"
                            }`}
                          >
                            {job.isOpen ? "Open" : "Closed"}
                          </button>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              type="button"
                              onClick={() => openEditJob(job)}
                              title="Edit job"
                              className="p-1.5 rounded-lg text-slate-500 hover:text-blue-700 hover:bg-blue-50 cursor-pointer"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteJob(job._id)}
                              title="Delete job"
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
            )
          ) : filteredApps.length === 0 ? (
            <div className="py-14 text-center space-y-2">
              <Users className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-sm font-bold text-slate-800">
                No applications yet
              </p>
              <p className="text-xs text-slate-500">
                Submitted resumes from the public Careers page will appear here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F8FAFC] text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <tr>
                    <th className="px-4 py-3.5">Candidate</th>
                    <th className="px-4 py-3.5">Applied Role</th>
                    <th className="px-4 py-3.5">Date</th>
                    <th className="px-4 py-3.5">Resume</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredApps.map((app) => {
                    const wa = whatsappUrl(app.phone);
                    return (
                      <tr key={app._id} className="hover:bg-[#F8FAFC]/80">
                        <td className="px-4 py-3.5">
                          <p className="font-semibold text-slate-900">
                            {app.name}
                          </p>
                          <p className="text-xs text-slate-500">{app.email}</p>
                        </td>
                        <td className="px-4 py-3.5 text-xs font-medium text-slate-700">
                          {app.jobId?.title || app.roleTitle}
                        </td>
                        <td className="px-4 py-3.5 text-xs text-slate-500 whitespace-nowrap">
                          {formatDate(app.createdAt)}
                        </td>
                        <td className="px-4 py-3.5 whitespace-nowrap">
                          {app.resumeUrl ? (
                            <a
                              href={app.resumeUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                            >
                              Resume <ExternalLink className="w-3 h-3" />
                            </a>
                          ) : (
                            <span className="text-xs text-slate-400">—</span>
                          )}
                        </td>
                        <td className="px-4 py-3.5">
                          <select
                            value={app.status}
                            onChange={(e) =>
                              handleQuickStatus(app._id, e.target.value)
                            }
                            aria-label="Update candidate status"
                            className={`rounded-full px-2.5 py-1 text-xs font-semibold border cursor-pointer focus:outline-none ${appStatusBadge(
                              app.status
                            )}`}
                          >
                            {APP_STATUS_OPTIONS.slice(1).map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center justify-end gap-1.5">
                            {wa && (
                              <a
                                href={wa}
                                target="_blank"
                                rel="noreferrer"
                                title="WhatsApp candidate"
                                className="p-1.5 rounded-lg text-slate-500 hover:text-emerald-700 hover:bg-emerald-50"
                              >
                                <MessageCircle className="w-4 h-4" />
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={() => openCandidate(app)}
                              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 cursor-pointer"
                            >
                              View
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

      {/* Post / Edit Job Drawer */}
      {jobDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            aria-hidden="true"
            onClick={() => setJobDrawerOpen(false)}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-[2px]"
          />
          <aside className="relative w-full max-w-lg bg-white h-full shadow-2xl z-10 flex flex-col">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-950">
                {editingJobId ? "Edit Job Post" : "Post New Job"}
              </h2>
              <button
                type="button"
                onClick={() => setJobDrawerOpen(false)}
                className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleSaveJob}
              className="flex-1 overflow-y-auto p-6 space-y-4 text-sm"
            >
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Job Title <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={jobForm.title}
                  onChange={(e) =>
                    setJobForm((p) => ({ ...p, title: e.target.value }))
                  }
                  placeholder="e.g. Frontend React Intern"
                  className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 focus:bg-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Department
                  </label>
                  <input
                    type="text"
                    value={jobForm.department}
                    onChange={(e) =>
                      setJobForm((p) => ({ ...p, department: e.target.value }))
                    }
                    className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 focus:bg-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Job Type
                  </label>
                  <select
                    value={jobForm.type}
                    onChange={(e) =>
                      setJobForm((p) => ({ ...p, type: e.target.value }))
                    }
                    className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 focus:bg-white focus:outline-none focus:border-blue-500"
                  >
                    {JOB_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Work Mode
                  </label>
                  <select
                    value={jobForm.workMode}
                    onChange={(e) =>
                      setJobForm((p) => ({ ...p, workMode: e.target.value }))
                    }
                    className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 focus:bg-white focus:outline-none focus:border-blue-500"
                  >
                    {WORK_MODES.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    value={jobForm.location}
                    onChange={(e) =>
                      setJobForm((p) => ({ ...p, location: e.target.value }))
                    }
                    className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 focus:bg-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Salary / Stipend (Optional)
                  </label>
                  <input
                    type="text"
                    value={jobForm.salaryRange}
                    onChange={(e) =>
                      setJobForm((p) => ({ ...p, salaryRange: e.target.value }))
                    }
                    placeholder="₹15k – ₹25k / mo"
                    className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 focus:bg-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Experience
                  </label>
                  <input
                    type="text"
                    value={jobForm.experience}
                    onChange={(e) =>
                      setJobForm((p) => ({ ...p, experience: e.target.value }))
                    }
                    placeholder="0–2 Years"
                    className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 focus:bg-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Short Summary
                </label>
                <textarea
                  rows={2}
                  value={jobForm.description}
                  onChange={(e) =>
                    setJobForm((p) => ({ ...p, description: e.target.value }))
                  }
                  placeholder="Brief overview of the role..."
                  className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 focus:bg-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Responsibilities (one per line)
                </label>
                <textarea
                  rows={3}
                  value={jobForm.responsibilities}
                  onChange={(e) =>
                    setJobForm((p) => ({
                      ...p,
                      responsibilities: e.target.value,
                    }))
                  }
                  placeholder={"Build React UI components\nIntegrate REST APIs"}
                  className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 focus:bg-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Skills (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={jobForm.skills}
                    onChange={(e) =>
                      setJobForm((p) => ({ ...p, skills: e.target.value }))
                    }
                    placeholder="React, Node.js, MongoDB"
                    className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 focus:bg-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Deadline (Optional)
                  </label>
                  <input
                    type="date"
                    value={jobForm.deadline}
                    onChange={(e) =>
                      setJobForm((p) => ({ ...p, deadline: e.target.value }))
                    }
                    className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 focus:bg-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={jobForm.isOpen}
                  onChange={(e) =>
                    setJobForm((p) => ({ ...p, isOpen: e.target.checked }))
                  }
                  className="w-4 h-4 rounded border-slate-300 text-blue-600"
                />
                Open for applications on public Careers page
              </label>

              <div className="pt-4 border-t border-slate-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setJobDrawerOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingJob}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 cursor-pointer"
                >
                  {savingJob && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  {editingJobId ? "Save Job" : "Post Job"}
                </button>
              </div>
            </form>
          </aside>
        </div>
      )}

      {/* Candidate Detail Drawer */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            aria-hidden="true"
            onClick={() => setSelectedApp(null)}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-[2px]"
          />
          <aside className="relative w-full max-w-lg bg-white h-full shadow-2xl z-10 flex flex-col">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                  {selectedApp.jobId?.title || selectedApp.roleTitle}
                </p>
                <h2 className="text-lg font-bold text-slate-950">
                  {selectedApp.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedApp(null)}
                className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-5 text-sm">
              <div className="flex flex-wrap gap-2">
                {selectedApp.resumeUrl && (
                  <a
                    href={selectedApp.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 text-blue-700 text-xs font-semibold hover:bg-blue-100"
                  >
                    View Resume <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {selectedApp.portfolioUrl && (
                  <a
                    href={selectedApp.portfolioUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200"
                  >
                    Portfolio / GitHub <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {whatsappUrl(selectedApp.phone) && (
                  <a
                    href={whatsappUrl(selectedApp.phone)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-semibold hover:bg-emerald-100"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp
                  </a>
                )}
              </div>

              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-4 space-y-2 text-xs">
                <p>
                  <strong>Email:</strong> {selectedApp.email}
                </p>
                {selectedApp.phone && (
                  <p>
                    <strong>Phone:</strong> {selectedApp.phone}
                  </p>
                )}
                <p>
                  <strong>Applied:</strong> {formatDate(selectedApp.createdAt)}
                </p>
                {selectedApp.coverNote && (
                  <div className="pt-2 border-t border-slate-200/70">
                    <p className="font-bold text-slate-600 mb-1">Cover Note</p>
                    <p className="text-slate-800 whitespace-pre-wrap">
                      {selectedApp.coverNote}
                    </p>
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-slate-200 p-4 space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Hiring Status
                  </label>
                  <select
                    value={appStatusDraft}
                    onChange={(e) => setAppStatusDraft(e.target.value)}
                    className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                  >
                    {APP_STATUS_OPTIONS.slice(1).map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Internal Admin Note (Private)
                  </label>
                  <textarea
                    rows={2}
                    value={appNoteDraft}
                    onChange={(e) => setAppNoteDraft(e.target.value)}
                    placeholder="e.g. Good MERN projects, schedule call Monday"
                    className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3 py-2 text-xs focus:outline-none focus:border-blue-500"
                  />
                </div>
                <button
                  type="button"
                  disabled={busyApp}
                  onClick={handleSaveAppMeta}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-slate-900 hover:bg-blue-600 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  Save Status &amp; Note
                </button>
              </div>

              <form
                onSubmit={handleSendCandidateEmail}
                className="space-y-2.5 pt-2 border-t border-slate-200"
              >
                <p className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-blue-600" />
                  Send Email to Candidate (Nodemailer)
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    {
                      label: "Shortlist",
                      subject: `Shortlisted for ${selectedApp.roleTitle} — Sernite`,
                      body: `Hi ${selectedApp.name},\n\nWe reviewed your profile for ${selectedApp.roleTitle} and would like to shortlist you for the next round. Please reply with your availability for a quick intro call.\n\nBest,\nSernite Hiring Team`,
                    },
                    {
                      label: "Interview Invite",
                      subject: `Interview Invitation — ${selectedApp.roleTitle} at Sernite`,
                      body: `Hi ${selectedApp.name},\n\nWe loved your profile and projects! We'd like to invite you for an interview for ${selectedApp.roleTitle}.\n\nDate & Time: [Add Date/Time]\nMeeting Link: [Add Google Meet Link]\n\nPlease confirm if this works for you.\n\nBest,\nSernite Hiring Team`,
                    },
                    {
                      label: "Ready to Hire",
                      subject: `Congratulations! Offer for ${selectedApp.roleTitle} — Sernite`,
                      body: `Hi ${selectedApp.name},\n\nCongratulations! We are excited to move forward and hire you for ${selectedApp.roleTitle} at Sernite Technology Services. Please reply to confirm so we can share your onboarding details.\n\nWelcome aboard!\nSernite Team`,
                    },
                  ].map((tpl) => (
                    <button
                      key={tpl.label}
                      type="button"
                      onClick={() => {
                        setEmailSubject(tpl.subject);
                        setEmailMessage(tpl.body);
                      }}
                      className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-[11px] font-semibold hover:bg-blue-100 cursor-pointer"
                    >
                      {tpl.label}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                  className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3 py-2 text-xs focus:bg-white focus:outline-none focus:border-blue-500"
                />
                <textarea
                  rows={3}
                  value={emailMessage}
                  onChange={(e) => setEmailMessage(e.target.value)}
                  placeholder="Write interview invite or feedback message..."
                  className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  disabled={busyApp || !emailMessage.trim()}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 cursor-pointer"
                >
                  {busyApp ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Send className="w-3.5 h-3.5" />
                  )}
                  Send Email
                </button>
              </form>
            </div>
          </aside>
        </div>
      )}
    </AdminLayout>
  );
};

export default ManageCareers;
