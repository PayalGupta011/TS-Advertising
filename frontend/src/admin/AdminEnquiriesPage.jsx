import { useEffect, useState } from "react";
import { Search, Trash2, Eye, X, Loader2 } from "lucide-react";
import api from "../services/api";
import { ErrorBanner, Pagination } from "../components/common/StateViews";

const STATUS_STYLES = {
  new: "bg-[#E9E5FF] text-[#4033B9]",
  contacted: "bg-sky-50 text-sky-700",
  in_progress: "bg-amber-50 text-amber-700",
  closed: "bg-emerald-50 text-emerald-700",
};

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [type, setType] = useState("all");
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({ pages: 1 });
  const [selected, setSelected] = useState(null);
  const [saving, setSaving] = useState(false);

  const loadEnquiries = async () => {
    try {
      const params = new URLSearchParams({ page: String(page), limit: "15", status, type });
      if (search.trim()) params.set("search", search.trim());
      const res = await api.get(`/enquiries?${params.toString()}`);
      setEnquiries(res.data.data || []);
      setMeta(res.data.meta || { pages: 1 });
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams({ page: String(page), limit: "15", status, type });
    if (search.trim()) params.set("search", search.trim());
    api
      .get(`/enquiries?${params.toString()}`)
      .then((res) => {
        if (!active) return;
        setEnquiries(res.data.data || []);
        setMeta(res.data.meta || { pages: 1 });
        setError("");
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, status, type]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    try {
      await api.put(`/enquiries/${selected._id}`, {
        status: selected.status,
        adminNotes: selected.adminNotes,
      });
      setSelected(null);
      loadEnquiries();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this enquiry?")) return;
    try {
      await api.delete(`/enquiries/${id}`);
      loadEnquiries();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E1B3A]">Enquiries & Leads</h1>
        <p className="text-sm text-[#4A4668] mt-1">
          All contact form, multi-step quote, and scope estimator submissions saved in MongoDB.
        </p>
      </div>

      <div className="flex flex-wrap gap-3 bg-white p-4 rounded-2xl border border-[#E8E5F8]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setPage(1);
            loadEnquiries();
          }}
          className="flex-1 min-w-[200px] flex gap-2"
        >
          <div className="flex-1 flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8]">
            <Search className="w-4 h-4 text-[#706B8E]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, company, service..."
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-[#F5F3FF] text-[#4033B9] text-sm font-semibold cursor-pointer"
          >
            Search
          </button>
        </form>

        <select
          value={type}
          onChange={(e) => {
            setType(e.target.value);
            setPage(1);
          }}
          className="px-3.5 py-2 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm font-medium outline-none"
        >
          <option value="all">All Types</option>
          <option value="contact">Contact</option>
          <option value="quote">Quote</option>
          <option value="estimator">Estimator</option>
        </select>

        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
          className="px-3.5 py-2 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm font-medium outline-none"
        >
          <option value="all">All Statuses</option>
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="in_progress">In Progress</option>
          <option value="closed">Closed</option>
        </select>
      </div>

      {error && <ErrorBanner message={error} onRetry={loadEnquiries} />}

      <div className="rounded-3xl bg-white border border-[#E8E5F8] overflow-hidden ts-card-shadow">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F5F3FF] border-b border-[#E8E5F8] text-xs font-bold uppercase tracking-wider text-[#4033B9]">
                <th className="px-5 py-3.5">Lead</th>
                <th className="px-5 py-3.5">Type</th>
                <th className="px-5 py-3.5">Service</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Date</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EEFA] text-sm">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-[#706B8E]">
                    Loading enquiries...
                  </td>
                </tr>
              ) : enquiries.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-[#706B8E]">
                    No enquiries found.
                  </td>
                </tr>
              ) : (
                enquiries.map((item) => (
                  <tr key={item._id} className="hover:bg-[#F7F7FB]/70">
                    <td className="px-5 py-3.5">
                      <p className="font-bold text-[#1E1B3A]">{item.name}</p>
                      <p className="text-xs text-[#706B8E]">
                        {item.email} {item.phone ? `• ${item.phone}` : ""}
                      </p>
                    </td>
                    <td className="px-5 py-3.5 uppercase text-xs font-bold text-[#4033B9]">{item.type}</td>
                    <td className="px-5 py-3.5 max-w-xs truncate">
                      {item.serviceInterested || item.servicesSelected?.join(", ") || "—"}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
                          STATUS_STYLES[item.status] || "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {item.status.replace("_", " ")}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-[#706B8E]">
                      {new Date(item.createdAt).toLocaleDateString("en-IN")}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelected(structuredClone(item))}
                          className="p-2 rounded-lg bg-[#F5F3FF] text-[#6254E8] hover:bg-[#E9E5FF] cursor-pointer"
                          title="View & Update"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(item._id)}
                          className="p-2 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Pagination page={page} pages={meta.pages} onPageChange={setPage} />

      {selected && (
        <div className="fixed inset-0 z-50 bg-[#1E1B3A]/35 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-xl rounded-3xl bg-white border border-[#E8E5F8] ts-card-shadow overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E8E5F8] flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[#1E1B3A]">Enquiry Details</h2>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-1.5 rounded-lg text-[#706B8E] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleUpdate} className="p-6 space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-3 bg-[#F7F7FB] p-4 rounded-2xl border border-[#E8E5F8]">
                <div>
                  <p className="text-xs text-[#706B8E]">Name</p>
                  <p className="font-bold">{selected.name}</p>
                </div>
                <div>
                  <p className="text-xs text-[#706B8E]">Email</p>
                  <p className="font-bold break-all">{selected.email}</p>
                </div>
                <div>
                  <p className="text-xs text-[#706B8E]">Phone</p>
                  <p className="font-semibold">{selected.phone || "—"}</p>
                </div>
                <div>
                  <p className="text-xs text-[#706B8E]">Company</p>
                  <p className="font-semibold">{selected.company || "—"}</p>
                </div>
                <div>
                  <p className="text-xs text-[#706B8E]">Budget</p>
                  <p className="font-semibold">{selected.budgetRange || "—"}</p>
                </div>
                <div>
                  <p className="text-xs text-[#706B8E]">Timeline</p>
                  <p className="font-semibold">{selected.timeline || "—"}</p>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-[#1E1B3A] mb-1">Project Requirements</p>
                <p className="p-3.5 rounded-xl bg-[#F5F3FF] text-[#1E1B3A] whitespace-pre-line">
                  {selected.projectDescription}
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E1B3A] mb-1">Lead Status</label>
                <select
                  value={selected.status}
                  onChange={(e) => setSelected({ ...selected, status: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] outline-none"
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="in_progress">In Progress</option>
                  <option value="closed">Closed</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E1B3A] mb-1">Internal Admin Notes</label>
                <textarea
                  rows={3}
                  value={selected.adminNotes || ""}
                  onChange={(e) => setSelected({ ...selected, adminNotes: e.target.value })}
                  placeholder="Follow-up notes, call summary..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="px-5 py-2.5 rounded-xl border border-[#E8E5F8] font-semibold text-[#4A4668] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 rounded-xl ts-gradient-primary text-white font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />} Save Status
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
