import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  FileText,
  Mail,
  MessageCircle,
  ExternalLink,
  X,
  Send,
  Trash2,
  Loader2,
  ShieldCheck,
  Inbox,
  Save,
} from "lucide-react";
import api from "../../api/axios";
import AdminLayout from "../../components/admin/AdminLayout";

const STATUS_TABS = ["All", "New", "In Review", "Quoted", "Closed"];
const DATE_FILTERS = ["All Time", "Today", "Last 7 Days", "This Month", "Custom Date"];

const statusBadge = (status) => {
  if (status === "New")
    return "bg-blue-50 text-blue-700 border-blue-200";
  if (status === "In Review")
    return "bg-amber-50 text-amber-700 border-amber-200";
  if (status === "Quoted" || status === "Replied")
    return "bg-indigo-50 text-indigo-700 border-indigo-200";
  return "bg-emerald-50 text-emerald-700 border-emerald-200";
};

const whatsappUrl = (phone) => {
  const digits = String(phone || "").replace(/\D/g, "");
  if (!digits) return null;
  const normalized = digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me/${normalized}`;
};

const formatDateTime = (iso) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
};

const matchesDateFilter = (iso, filter, customDate) => {
  if (filter === "All Time" || !iso) return true;
  const d = new Date(iso);
  const now = new Date();
  if (filter === "Today") {
    return (
      d.getFullYear() === now.getFullYear() &&
      d.getMonth() === now.getMonth() &&
      d.getDate() === now.getDate()
    );
  }
  if (filter === "Last 7 Days") {
    return now - d <= 7 * 24 * 60 * 60 * 1000;
  }
  if (filter === "This Month") {
    return (
      d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth()
    );
  }
  if (filter === "Custom Date" && customDate) {
    const ymd = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
      d.getDate()
    ).padStart(2, "0")}`;
    return ymd === customDate;
  }
  return true;
};

const ManageInquiries = () => {
  const [section, setSection] = useState("quotes"); // 'quotes' | 'contacts'
  const [inquiries, setInquiries] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("All Time");
  const [customDate, setCustomDate] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [selectedContact, setSelectedContact] = useState(null);
  const [statusDraft, setStatusDraft] = useState("New");
  const [noteDraft, setNoteDraft] = useState("");
  const [proposalUrlDraft, setProposalUrlDraft] = useState("");
  const [replyText, setReplyText] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let ignore = false;
    Promise.all([api.get("/inquiries"), api.get("/contacts")])
      .then(([inqRes, conRes]) => {
        if (ignore) return;
        setInquiries(inqRes.data?.inquiries || []);
        setContacts(conRes.data?.contacts || []);
      })
      .catch((err) => {
        if (ignore) return;
        toast.error(err.response?.data?.message || "Could not load inquiries.");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, []);

  const openInquiry = (item) => {
    setSelectedInquiry(item);
    setSelectedContact(null);
    setStatusDraft(item.status);
    setNoteDraft(item.adminNote || "");
    setProposalUrlDraft(item.proposalUrl || "");
    setReplyText("");
  };

  const openContact = (item) => {
    setSelectedContact(item);
    setSelectedInquiry(null);
    setReplyText("");
  };

  const closeDrawer = () => {
    setSelectedInquiry(null);
    setSelectedContact(null);
    setReplyText("");
  };

  const handleSaveInquiryMeta = async () => {
    if (!selectedInquiry) return;
    setBusy(true);
    try {
      const res = await api.put(`/inquiries/${selectedInquiry._id}`, {
        status: statusDraft,
        adminNote: noteDraft,
        proposalUrl: proposalUrlDraft.trim(),
      });
      const updated = res.data?.inquiry;
      setSelectedInquiry(updated);
      setInquiries((prev) =>
        prev.map((i) => (i._id === updated._id ? updated : i))
      );
      toast.success("Inquiry updated!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed.");
    } finally {
      setBusy(false);
    }
  };

  const handleReplyInquiry = async (e) => {
    e.preventDefault();
    if (!selectedInquiry || !replyText.trim()) return;
    setBusy(true);
    try {
      const res = await api.post(`/inquiries/${selectedInquiry._id}/reply`, {
        message: replyText.trim(),
      });
      const updated = res.data?.inquiry;
      setSelectedInquiry(updated);
      setStatusDraft(updated.status);
      setInquiries((prev) =>
        prev.map((i) => (i._id === updated._id ? updated : i))
      );
      setReplyText("");
      toast.success("Reply saved & emailed to client!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not send reply.");
    } finally {
      setBusy(false);
    }
  };

  const handleReplyContact = async (e) => {
    e.preventDefault();
    if (!selectedContact || !replyText.trim()) return;
    setBusy(true);
    try {
      const res = await api.post(`/contacts/${selectedContact._id}/reply`, {
        message: replyText.trim(),
      });
      const updated = res.data?.contact;
      setSelectedContact(updated);
      setContacts((prev) =>
        prev.map((c) => (c._id === updated._id ? updated : c))
      );
      setReplyText("");
      toast.success("Reply sent via email!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not send reply.");
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteInquiry = async (id) => {
    try {
      await api.delete(`/inquiries/${id}`);
      setInquiries((prev) => prev.filter((i) => i._id !== id));
      if (selectedInquiry?._id === id) closeDrawer();
      toast.success("Inquiry deleted.");
    } catch {
      toast.error("Could not delete inquiry.");
    }
  };

  const handleDeleteContact = async (id) => {
    try {
      await api.delete(`/contacts/${id}`);
      setContacts((prev) => prev.filter((c) => c._id !== id));
      if (selectedContact?._id === id) closeDrawer();
      toast.success("Message deleted.");
    } catch {
      toast.error("Could not delete message.");
    }
  };

  const q = search.trim().toLowerCase();
  const filteredInquiries = inquiries.filter((i) => {
    const matchStatus = statusFilter === "All" || i.status === statusFilter;
    const matchDate = matchesDateFilter(i.createdAt, dateFilter, customDate);
    const matchQuery =
      !q ||
      i.name?.toLowerCase().includes(q) ||
      i.email?.toLowerCase().includes(q) ||
      i.referenceId?.toLowerCase().includes(q) ||
      i.services?.some((s) => s.toLowerCase().includes(q));
    return matchStatus && matchDate && matchQuery;
  });

  const filteredContacts = contacts.filter((c) => {
    const matchDate = matchesDateFilter(c.createdAt, dateFilter, customDate);
    const matchQuery =
      !q ||
      c.name?.toLowerCase().includes(q) ||
      c.email?.toLowerCase().includes(q) ||
      c.subject?.toLowerCase().includes(q);
    return matchDate && matchQuery;
  });

  return (
    <AdminLayout
      title="Quote Inquiries"
      searchValue={search}
      onSearchChange={setSearch}
      searchPlaceholder="Search name, email, ref ID, service..."
    >
      <div className="space-y-5">
        {/* Top Switcher Tabs & Date Filter */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="inline-flex rounded-xl bg-white border border-slate-200 p-1 w-fit">
            <button
              type="button"
              onClick={() => setSection("quotes")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                section === "quotes"
                  ? "bg-blue-600 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              Quote Requests ({inquiries.length})
            </button>
            <button
              type="button"
              onClick={() => setSection("contacts")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                section === "contacts"
                  ? "bg-blue-600 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Inbox className="w-3.5 h-3.5" />
              Contact Messages ({contacts.length})
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              aria-label="Filter by date"
              className="rounded-xl bg-white border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              {DATE_FILTERS.map((df) => (
                <option key={df} value={df}>
                  {df}
                </option>
              ))}
            </select>
            {dateFilter === "Custom Date" && (
              <input
                type="date"
                value={customDate}
                onChange={(e) => setCustomDate(e.target.value)}
                aria-label="Select custom date"
                className="rounded-xl bg-white border border-slate-200 px-3 py-1.5 text-xs text-slate-700 focus:outline-none focus:border-blue-500"
              />
            )}
          </div>
        </div>

        {/* Status Filter Pills (Quote Requests) */}
        {section === "quotes" && (
          <div className="flex flex-wrap items-center gap-1.5">
            {STATUS_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  statusFilter === tab
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white text-slate-600 border-slate-200 hover:border-blue-300"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        )}

        {/* Data Table */}
        <div className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden">
          {loading ? (
            <div className="py-14 flex items-center justify-center gap-2 text-sm text-slate-500">
              <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
              Loading live leads...
            </div>
          ) : section === "quotes" ? (
            filteredInquiries.length === 0 ? (
              <div className="py-14 px-4 text-center space-y-2">
                <Inbox className="w-10 h-10 text-slate-300 mx-auto" />
                <p className="text-sm font-bold text-slate-800">
                  No quote inquiries yet
                </p>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  When a client submits a quote request from the website, the full record, exact date &amp; time, and contact options will appear here.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#F8FAFC] text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    <tr>
                      <th className="px-4 py-3.5">ID &amp; Date</th>
                      <th className="px-4 py-3.5">Client Info</th>
                      <th className="px-4 py-3.5">Service</th>
                      <th className="px-4 py-3.5">Budget</th>
                      <th className="px-4 py-3.5">Timeline</th>
                      <th className="px-4 py-3.5">Status</th>
                      <th className="px-4 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredInquiries.map((item) => {
                      const wa = whatsappUrl(item.phone);
                      return (
                        <tr key={item._id} className="hover:bg-[#F8FAFC]/80">
                          <td className="px-4 py-4 whitespace-nowrap">
                            <p className="text-xs font-bold text-blue-600 tabular-nums">
                              #{item.referenceId}
                            </p>
                            <p className="text-[11px] text-slate-500 mt-0.5">
                              {formatDateTime(item.createdAt)}
                            </p>
                          </td>
                          <td className="px-4 py-4">
                            <p className="font-semibold text-slate-900">
                              {item.name}
                            </p>
                            <p className="text-xs text-slate-500">
                              {item.email}
                            </p>
                            {item.phone && (
                              <p className="text-[11px] text-slate-400">
                                {item.phone}
                              </p>
                            )}
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex flex-wrap gap-1 max-w-[180px]">
                              {(item.services || []).slice(0, 2).map((s) => (
                                <span
                                  key={s}
                                  className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-medium"
                                >
                                  {s}
                                </span>
                              ))}
                              {(item.services || []).length > 2 && (
                                <span className="text-[11px] text-slate-400">
                                  +{item.services.length - 2}
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-4 text-xs font-semibold text-slate-800 whitespace-nowrap">
                            {item.budget}
                          </td>
                          <td className="px-4 py-4 text-xs text-slate-600 whitespace-nowrap">
                            {item.timeline}
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <span
                              className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold border ${statusBadge(
                                item.status
                              )}`}
                            >
                              {item.status}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center justify-end gap-1.5">
                              <a
                                href={`mailto:${item.email}?subject=Re: ${item.referenceId}`}
                                title="Email client"
                                className="p-1.5 rounded-lg text-slate-500 hover:text-blue-700 hover:bg-blue-50"
                              >
                                <Mail className="w-4 h-4" />
                              </a>
                              {wa && (
                                <a
                                  href={wa}
                                  target="_blank"
                                  rel="noreferrer"
                                  title="WhatsApp client"
                                  className="p-1.5 rounded-lg text-slate-500 hover:text-emerald-700 hover:bg-emerald-50"
                                >
                                  <MessageCircle className="w-4 h-4" />
                                </a>
                              )}
                              <button
                                type="button"
                                onClick={() => openInquiry(item)}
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
            )
          ) : filteredContacts.length === 0 ? (
            <div className="py-14 text-center space-y-2">
              <Inbox className="w-9 h-9 text-slate-300 mx-auto" />
              <p className="text-sm font-semibold text-slate-700">
                No contact messages yet
              </p>
              <p className="text-xs text-slate-500">
                Messages from the Contact Us page will show up here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F8FAFC] text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-3.5">Sender</th>
                    <th className="px-5 py-3.5">Subject</th>
                    <th className="px-5 py-3.5">Date &amp; Time</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredContacts.map((c) => (
                    <tr key={c._id} className="hover:bg-[#F8FAFC]/80">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-900">{c.name}</p>
                        <p className="text-xs text-slate-500">{c.email}</p>
                      </td>
                      <td className="px-5 py-4 text-slate-700">{c.subject}</td>
                      <td className="px-5 py-4 text-xs text-slate-500 whitespace-nowrap">
                        {formatDateTime(c.createdAt)}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold border ${statusBadge(
                            c.status
                          )}`}
                        >
                          {c.status}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => openContact(c)}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 cursor-pointer"
                        >
                          Reply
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

      {/* Slide-Over Detail Drawer (Quote Inquiry or Contact) */}
      {(selectedInquiry || selectedContact) && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            aria-hidden="true"
            onClick={closeDrawer}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-[2px]"
          />
          <aside className="relative w-full max-w-lg bg-white h-full shadow-2xl z-10 flex flex-col">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                  {selectedInquiry
                    ? selectedInquiry.referenceId
                    : "Contact Message"}
                </p>
                <h2 className="text-lg font-bold text-slate-950">
                  {(selectedInquiry || selectedContact).name}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-5 text-sm">
              {/* Quick Contact Row */}
              <div className="flex flex-wrap gap-2">
                <a
                  href={`mailto:${(selectedInquiry || selectedContact).email}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 text-blue-700 text-xs font-semibold hover:bg-blue-100"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Email Client
                </a>
                {whatsappUrl((selectedInquiry || selectedContact).phone) && (
                  <a
                    href={whatsappUrl(
                      (selectedInquiry || selectedContact).phone
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-semibold hover:bg-emerald-100"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp
                  </a>
                )}
              </div>

              {/* Brief */}
              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-4 space-y-2">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  {selectedInquiry ? "Project Brief" : "Message"}
                </p>
                <p className="text-slate-800 whitespace-pre-wrap leading-relaxed">
                  {(selectedInquiry || selectedContact).message}
                </p>
                {selectedInquiry && (
                  <div className="pt-2 border-t border-slate-200/70 space-y-1 text-xs text-slate-600">
                    <p>
                      <strong>Budget:</strong> {selectedInquiry.budget} ·{" "}
                      <strong>Timeline:</strong> {selectedInquiry.timeline}
                    </p>
                    {selectedInquiry.company && (
                      <p>
                        <strong>Company:</strong> {selectedInquiry.company}
                      </p>
                    )}
                    {selectedInquiry.referenceUrl && (
                      <a
                        href={selectedInquiry.referenceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-blue-700 hover:underline mr-3"
                      >
                        Reference Link <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {selectedInquiry.attachmentUrl && (
                      <a
                        href={selectedInquiry.attachmentUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-blue-700 hover:underline"
                      >
                        Attachment <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {selectedInquiry.ndaRequired && (
                      <p className="inline-flex items-center gap-1 text-emerald-700 font-semibold pt-1">
                        <ShieldCheck className="w-3.5 h-3.5" /> NDA Requested
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Inquiry Status & Private Note */}
              {selectedInquiry && (
                <div className="rounded-2xl border border-slate-200 p-4 space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Status
                    </label>
                    <select
                      value={statusDraft}
                      onChange={(e) => setStatusDraft(e.target.value)}
                      className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-blue-500"
                    >
                      {["New", "In Review", "Quoted", "Closed"].map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Proposal / Estimate Link (PDF or Drive — Visible to client)
                    </label>
                    <input
                      type="url"
                      value={proposalUrlDraft}
                      onChange={(e) => setProposalUrlDraft(e.target.value)}
                      placeholder="https://drive.google.com/..."
                      className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Internal Admin Note (Private)
                    </label>
                    <textarea
                      rows={2}
                      value={noteDraft}
                      onChange={(e) => setNoteDraft(e.target.value)}
                      placeholder="Only visible to admins..."
                      className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={handleSaveInquiryMeta}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-slate-900 hover:bg-blue-600 transition-colors cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    Save Status, Proposal &amp; Note
                  </button>
                </div>
              )}

              {/* Replies Thread */}
              <div className="space-y-2.5">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Reply History ({(selectedInquiry || selectedContact).replies?.length || 0})
                </p>
                {((selectedInquiry || selectedContact).replies || []).length === 0 ? (
                  <p className="text-xs text-slate-400">No replies sent yet.</p>
                ) : (
                  (selectedInquiry || selectedContact).replies.map((r, i) => (
                    <div
                      key={r._id || i}
                      className="rounded-xl bg-blue-50 border border-blue-100 p-3 text-xs text-slate-800"
                    >
                      <p className="font-bold text-blue-700 mb-0.5">
                        Sernite Team · {formatDateTime(r.createdAt)}
                      </p>
                      <p className="whitespace-pre-wrap">{r.message}</p>
                    </div>
                  ))
                )}
              </div>

              {selectedInquiry?.updatedAt && (
                <p className="text-[11px] text-slate-400">
                  Submitted: {formatDateTime(selectedInquiry.createdAt)} · Last updated:{" "}
                  {formatDateTime(selectedInquiry.updatedAt)}
                </p>
              )}

              {/* Send Reply Box (Saves to MongoDB + Emails Client) */}
              <form
                onSubmit={
                  selectedInquiry ? handleReplyInquiry : handleReplyContact
                }
                className="space-y-2.5 pt-2 border-t border-slate-200"
              >
                <label className="block text-xs font-bold text-slate-700">
                  Send Reply (Saved + Emailed via Nodemailer)
                </label>
                <textarea
                  rows={3}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Write your response to the client..."
                  className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-blue-500"
                />
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      selectedInquiry
                        ? handleDeleteInquiry(selectedInquiry._id)
                        : handleDeleteContact(selectedContact._id)
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                  <button
                    type="submit"
                    disabled={busy || !replyText.trim()}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 cursor-pointer"
                  >
                    {busy ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Send className="w-3.5 h-3.5" />
                    )}
                    Send Reply
                  </button>
                </div>
              </form>
            </div>
          </aside>
        </div>
      )}
    </AdminLayout>
  );
};

export default ManageInquiries;
