import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Edit3,
  Trash2,
  Eye,
  EyeOff,
  Upload,
  Loader2,
  X,
} from "lucide-react";
import api from "../../services/api";
import { ErrorBanner, Pagination } from "../../components/common/StateViews";

const getByPath = (obj, path) => {
  if (!obj) return "";
  return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
};

const setByPath = (obj, path, value) => {
  const copy = structuredClone(obj);
  const parts = path.split(".");
  let curr = copy;
  for (let i = 0; i < parts.length - 1; i++) {
    if (!curr[parts[i]] || typeof curr[parts[i]] !== "object") {
      curr[parts[i]] = {};
    }
    curr = curr[parts[i]];
  }
  curr[parts[parts.length - 1]] = value;
  return copy;
};

export default function ResourceManager({ config }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({ pages: 1, total: 0 });

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({});
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState("");
  const [formError, setFormError] = useState("");

  const fetchItems = async () => {
    try {
      const params = new URLSearchParams({ page: String(page), limit: "12" });
      if (search.trim()) params.set("search", search.trim());
      if (statusFilter) params.set("status", statusFilter);
      const res = await api.get(`${config.endpoint}/admin/all?${params.toString()}`);
      setItems(res.data.data || []);
      setMeta(res.data.meta || { pages: 1, total: 0 });
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams({ page: String(page), limit: "12" });
    if (search.trim()) params.set("search", search.trim());
    if (statusFilter) params.set("status", statusFilter);
    api
      .get(`${config.endpoint}/admin/all?${params.toString()}`)
      .then((res) => {
        if (!active) return;
        setItems(res.data.data || []);
        setMeta(res.data.meta || { pages: 1, total: 0 });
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
  }, [config.endpoint, page, statusFilter]);

  const openCreate = () => {
    let initial = {};
    config.fields.forEach((f) => {
      if (f.defaultValue !== undefined) {
        initial = setByPath(initial, f.name, f.defaultValue);
      }
    });
    setEditingId(null);
    setFormData(initial);
    setFormError("");
    setModalOpen(true);
  };

  const openEdit = (item) => {
    let loaded = structuredClone(item);
    config.fields.forEach((f) => {
      if (f.type === "tags") {
        const arr = getByPath(loaded, f.name);
        if (Array.isArray(arr)) {
          loaded = setByPath(loaded, f.name, arr.join(", "));
        }
      }
    });
    setEditingId(item._id);
    setFormData(loaded);
    setFormError("");
    setModalOpen(true);
  };

  const handleImageUpload = async (fieldName, file) => {
    if (!file) return;
    setUploadingField(fieldName);
    setFormError("");
    try {
      const fd = new FormData();
      fd.append("image", file);
      fd.append("folder", config.uploadFolder || "ts-advertising");
      const res = await api.post("/media/upload", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setFormData((prev) => setByPath(prev, fieldName, res.data.data.url));
    } catch (err) {
      setFormError(`Upload failed: ${err.message}`);
    } finally {
      setUploadingField("");
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFormError("");
    try {
      let payload = structuredClone(formData);
      config.fields.forEach((f) => {
        if (f.type === "tags") {
          const val = getByPath(payload, f.name);
          if (typeof val === "string") {
            payload = setByPath(
              payload,
              f.name,
              val
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean)
            );
          }
        }
        if (f.type === "number") {
          const val = getByPath(payload, f.name);
          if (val !== undefined && val !== "") {
            payload = setByPath(payload, f.name, Number(val));
          }
        }
      });

      delete payload._id;
      delete payload.__v;
      delete payload.createdAt;
      delete payload.updatedAt;

      if (editingId) {
        await api.put(`${config.endpoint}/${editingId}`, payload);
      } else {
        await api.post(config.endpoint, payload);
      }
      setModalOpen(false);
      fetchItems();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (id) => {
    try {
      await api.patch(`${config.endpoint}/${id}/toggle`);
      fetchItems();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`Delete this ${config.singular}? This cannot be undone.`)) return;
    try {
      await api.delete(`${config.endpoint}/${id}`);
      fetchItems();
    } catch (err) {
      setError(err.message);
    }
  };

  const isPublishedItem = (item) => {
    if (typeof item.isPublished === "boolean") return item.isPublished;
    if (typeof item.isActive === "boolean") return item.isActive;
    return item.status === "published";
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E1B3A]">{config.title}</h1>
          <p className="text-sm text-[#4A4668] mt-1">{config.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl ts-gradient-primary text-white text-sm font-semibold ts-glow cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add {config.singular}
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3 bg-white p-4 rounded-2xl border border-[#E8E5F8]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setPage(1);
            fetchItems();
          }}
          className="flex-1 min-w-[220px] flex gap-2"
        >
          <div className="flex-1 flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8]">
            <Search className="w-4 h-4 text-[#706B8E]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${config.title.toLowerCase()}...`}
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
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="px-3.5 py-2 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm font-medium outline-none"
        >
          <option value="">All Status</option>
          <option value={config.statusFilterActive || "published"}>Active / Published</option>
          <option value={config.statusFilterInactive || "draft"}>Inactive / Draft</option>
        </select>
      </div>

      {error && <ErrorBanner message={error} onRetry={fetchItems} />}

      <div className="rounded-3xl bg-white border border-[#E8E5F8] overflow-hidden ts-card-shadow">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F5F3FF] border-b border-[#E8E5F8] text-xs font-bold uppercase tracking-wider text-[#4033B9]">
                {config.columns.map((col) => (
                  <th key={col.label} className="px-5 py-3.5">
                    {col.label}
                  </th>
                ))}
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EEFA] text-sm">
              {loading ? (
                <tr>
                  <td colSpan={config.columns.length + 2} className="px-5 py-10 text-center text-[#706B8E]">
                    Loading...
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={config.columns.length + 2} className="px-5 py-10 text-center text-[#706B8E]">
                    No {config.title.toLowerCase()} found. Click “Add {config.singular}” to create one.
                  </td>
                </tr>
              ) : (
                items.map((item) => {
                  const active = isPublishedItem(item);
                  return (
                    <tr key={item._id} className="hover:bg-[#F7F7FB]/70">
                      {config.columns.map((col) => {
                        const val = getByPath(item, col.key);
                        const avatar = col.avatarKey ? getByPath(item, col.avatarKey) : "";
                        return (
                          <td key={col.label} className="px-5 py-3.5 text-[#1E1B3A]">
                            <div className="flex items-center gap-3">
                              {avatar && (
                                <img
                                  src={avatar}
                                  alt={val || ""}
                                  className="w-8 h-8 rounded-lg object-contain bg-[#F7F7FB] p-1 border border-[#E8E5F8]"
                                />
                              )}
                              <span className={col.bold ? "font-bold" : ""}>{val || "—"}</span>
                            </div>
                          </td>
                        );
                      })}
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex px-2.5 py-1 rounded-full text-xs font-bold ${
                            active ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {active ? "Live" : "Draft / Hidden"}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleToggle(item._id)}
                            title={active ? "Unpublish / Hide" : "Publish / Activate"}
                            className="p-2 rounded-lg bg-[#F5F3FF] text-[#4033B9] hover:bg-[#E9E5FF] cursor-pointer"
                          >
                            {active ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                          <button
                            type="button"
                            onClick={() => openEdit(item)}
                            title="Edit"
                            className="p-2 rounded-lg bg-[#F5F3FF] text-[#6254E8] hover:bg-[#E9E5FF] cursor-pointer"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(item._id)}
                            title="Delete"
                            className="p-2 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Pagination page={page} pages={meta.pages} onPageChange={setPage} />

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-[#1E1B3A]/35 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-2xl max-h-[90vh] rounded-3xl bg-white border border-[#E8E5F8] ts-card-shadow flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E8E5F8] flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[#1E1B3A]">
                {editingId ? `Edit ${config.singular}` : `Create ${config.singular}`}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-[#706B8E] hover:bg-[#F5F3FF] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-4">
              {config.fields.map((field) => {
                const value = getByPath(formData, field.name);
                if (field.type === "checkbox") {
                  return (
                    <label key={field.name} className="flex items-center gap-2.5 text-sm font-semibold text-[#1E1B3A] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(value)}
                        onChange={(e) => setFormData((p) => setByPath(p, field.name, e.target.checked))}
                        className="w-4 h-4 accent-[#6254E8]"
                      />
                      <span>{field.label}</span>
                    </label>
                  );
                }

                return (
                  <div key={field.name}>
                    <label className="block text-xs font-bold text-[#1E1B3A] mb-1.5">
                      {field.label} {field.required && "*"}
                    </label>

                    {field.type === "textarea" ? (
                      <textarea
                        rows={field.rows || 4}
                        required={field.required}
                        value={value ?? ""}
                        placeholder={field.placeholder || ""}
                        onChange={(e) => setFormData((p) => setByPath(p, field.name, e.target.value))}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm outline-none focus:border-[#6254E8] focus:bg-white"
                      />
                    ) : field.type === "select" ? (
                      <select
                        required={field.required}
                        value={value ?? ""}
                        onChange={(e) => setFormData((p) => setByPath(p, field.name, e.target.value))}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm outline-none focus:border-[#6254E8]"
                      >
                        <option value="">Select...</option>
                        {field.options.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    ) : field.type === "image" ? (
                      <div className="space-y-2">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={value ?? ""}
                            placeholder="Paste image URL or upload..."
                            onChange={(e) => setFormData((p) => setByPath(p, field.name, e.target.value))}
                            className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm outline-none focus:border-[#6254E8]"
                          />
                          <label className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F5F3FF] text-[#4033B9] text-xs font-semibold hover:bg-[#E9E5FF] cursor-pointer">
                            {uploadingField === field.name ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <Upload className="w-4 h-4" />
                            )}
                            Upload
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => handleImageUpload(field.name, e.target.files?.[0])}
                            />
                          </label>
                        </div>
                        {value && (
                          <img
                            src={value}
                            alt="Preview"
                            className="h-20 w-auto rounded-xl border border-[#E8E5F8] object-contain bg-[#F7F7FB] p-1"
                          />
                        )}
                      </div>
                    ) : (
                      <input
                        type={field.type === "number" ? "number" : "text"}
                        required={field.required}
                        min={field.min}
                        max={field.max}
                        value={value ?? ""}
                        placeholder={field.placeholder || ""}
                        onChange={(e) => setFormData((p) => setByPath(p, field.name, e.target.value))}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm outline-none focus:border-[#6254E8] focus:bg-white"
                      />
                    )}
                  </div>
                );
              })}

              {formError && (
                <p className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5">
                  {formError}
                </p>
              )}

              <div className="pt-3 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-[#E8E5F8] text-sm font-semibold text-[#4A4668] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 rounded-xl ts-gradient-primary text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  {saving ? "Saving..." : editingId ? "Save Changes" : `Create ${config.singular}`}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
