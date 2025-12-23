import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { RefreshCw, Send, RotateCcw } from "lucide-react";
import toast from "react-hot-toast";

import ConfirmSendModal from "./ConfirmSendModal";
import EmailPreviewModal from "./EmailPreviewModal";
import { api } from "../api/axios";

const PAGE_SIZE = 10;

export default function EmailTable() {
  const location = useLocation();
  const isDashboard = location.pathname === "/dashboard";

  const [emails, setEmails] = useState([]);
  const [totalCount, setTotalCount] = useState(0);

  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);

  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [templates, setTemplates] = useState([]);
  const [selectedTemplateId, setSelectedTemplateId] = useState("");

  const [preview, setPreview] = useState(null);
  const [previewLoading, setPreviewLoading] = useState(false);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null);
  const [confirmMessage, setConfirmMessage] = useState("");

  /* ---------------- LOAD EMAILS ---------------- */
  const loadEmails = async () => {
    try {
      setLoading(true);

      const res = await api.get("/email/search", {
        params: {
          search: searchText,
          status: statusFilter,
          page,
          pageSize: PAGE_SIZE
        }
      });

      setEmails(res.data.data || []);
      setTotalCount(res.data.totalCount || 0);
    } catch {
      toast.error("Failed to load emails");
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- LOAD TEMPLATES ---------------- */
  const loadTemplates = async () => {
    try {
      const res = await api.get("/templates/Get");
      setTemplates(res.data || []);
    } catch {
      toast.error("Failed to load templates");
    }
  };

  /* ---------------- PREVIEW EMAIL ---------------- */
  const previewEmail = async () => {
    if (!selectedTemplateId) {
      toast.error("Please select a template first");
      return;
    }

    try {
      setPreviewLoading(true);
      const res = await api.post("/email/preview", {
        templateId: selectedTemplateId
      });
      setPreview(res.data);
    } catch {
      toast.error("Preview failed");
    } finally {
      setPreviewLoading(false);
    }
  };

  /* ---------------- CONFIRM SEND ---------------- */
  const openSendConfirm = () => {
    if (!selectedTemplateId) {
      toast.error("Please select an email template");
      return;
    }

    setConfirmMessage(
      `You are about to send emails to ${totalCount} recipients.
This action cannot be undone.`
    );

    setConfirmAction(() => sendEmails);
    setConfirmOpen(true);
  };

  /* ---------------- CONFIRM RETRY ---------------- */
  const openRetryConfirm = () => {
    if (!selectedTemplateId) {
      toast.error("Please select an email template");
      return;
    }

    const failedCount = emails.filter(e => e.status === "Failed").length;

    if (failedCount === 0) {
      toast("No failed emails to retry");
      return;
    }

    setConfirmMessage(
      `Retry sending ${failedCount} failed emails using the selected template?`
    );

    setConfirmAction(() => retryFailedEmails);
    setConfirmOpen(true);
  };

  /* ---------------- SEND EMAILS ---------------- */
  const sendEmails = async () => {
    try {
      setSending(true);
      await api.post("/email/send", { templateId: selectedTemplateId });
      toast.success("Email sending started");
      loadEmails();
    } catch {
      toast.error("Failed to send emails");
    } finally {
      setSending(false);
      setConfirmOpen(false);
    }
  };

  /* ---------------- RETRY FAILED ---------------- */
  const retryFailedEmails = async () => {
    try {
      setSending(true);
      await api.post("/email/retry", { templateId: selectedTemplateId });
      toast.success("Retry completed");
      loadEmails();
    } catch {
      toast.error("Retry failed");
    } finally {
      setSending(false);
      setConfirmOpen(false);
    }
  };

  /* ---------------- EFFECTS ---------------- */
  useEffect(() => {
    loadTemplates();
  }, []);

  useEffect(() => {
    loadEmails();
  }, [page, searchText, statusFilter]);

  useEffect(() => {
    setPage(1);
  }, [searchText, statusFilter]);

  const totalPages = Math.ceil(totalCount / PAGE_SIZE);

  const statusBadge = (status) => {
    switch (status) {
      case "Sent":
        return "bg-green-100 text-green-700";
      case "Failed":
        return "bg-red-100 text-red-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  return (
    <>
      <div className="bg-white rounded-lg shadow border p-6">

        {/* HEADER */}
        <div className="flex flex-wrap gap-3 justify-between mb-4">
          <h3 className="text-lg font-semibold">📧 Email Status</h3>

          {!isDashboard && (
            <div className="flex gap-2 flex-wrap">
              <select
                value={selectedTemplateId}
                onChange={(e) => setSelectedTemplateId(e.target.value)}
                className="border rounded px-3 py-2 text-sm"
              >
                <option value="">Select Email Template</option>
                {templates.map(t => (
                  <option key={t.id} value={t.id}>
                    {t.templateName}
                  </option>
                ))}
              </select>

              <button onClick={previewEmail} className="border px-4 py-2 rounded">
                👁 Preview
              </button>

              <button
                onClick={openSendConfirm}
                className="bg-indigo-600 text-white px-4 py-2 rounded"
              >
                <Send size={16} /> Send
              </button>

              <button
                onClick={openRetryConfirm}
                className="border border-red-300 text-red-600 px-4 py-2 rounded"
              >
                <RotateCcw size={16} /> Retry Failed
              </button>
            </div>
          )}

          <button onClick={loadEmails} className="border px-4 py-2 rounded">
            <RefreshCw size={16} /> Refresh
          </button>
        </div>

        {/* SEARCH & FILTER (DASHBOARD ONLY) */}
        {isDashboard && (
          <div className="flex gap-3 mb-4">
            <input
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search email, name or company"
              className="border rounded px-3 py-2 text-sm w-72"
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border rounded px-3 py-2 text-sm"
            >
              <option value="All">All</option>
              <option value="Pending">Pending</option>
              <option value="Sent">Sent</option>
              <option value="Failed">Failed</option>
            </select>
          </div>
        )}

        {/* TABLE */}
        <div className="overflow-x-auto border rounded">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Company</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan="4" className="text-center py-6">⏳ Loading...</td>
                </tr>
              )}

              {!loading && emails.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center py-6 text-gray-500">
                    No records found
                  </td>
                </tr>
              )}

              {emails.map(e => (
                <tr key={e.id} className="border-t">
                  <td className="px-4 py-3">{e.email}</td>
                  <td className="px-4 py-3">{e.name}</td>
                  <td className="px-4 py-3">{e.company}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-xs ${statusBadge(e.status)}`}>
                      {e.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="flex justify-end gap-2 mt-4">
            <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>
              Prev
            </button>
            <span>Page {page} of {totalPages}</span>
            <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>
              Next
            </button>
          </div>
        )}
      </div>

      {/* MODALS */}
      {preview && (
        <EmailPreviewModal preview={preview} onClose={() => setPreview(null)} />
      )}

      <ConfirmSendModal
        open={confirmOpen}
        title="Confirm Action"
        message={confirmMessage}
        confirmText="Yes, Proceed"
        onClose={() => setConfirmOpen(false)}
        onConfirm={confirmAction}
      />
    </>
  );
}
