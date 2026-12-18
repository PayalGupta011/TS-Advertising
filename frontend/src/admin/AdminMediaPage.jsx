import { useEffect, useState } from "react";
import { Upload, Copy, Trash2, Check, Loader2 } from "lucide-react";
import api from "../services/api";
import { ErrorBanner } from "../components/common/StateViews";

export default function AdminMediaPage() {
  const [assets, setAssets] = useState([]);
  const [cloudinaryEnabled, setCloudinaryEnabled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState("");
  const [error, setError] = useState("");

  const loadMedia = async () => {
    try {
      const res = await api.get("/media");
      setAssets(res.data.data || []);
      setCloudinaryEnabled(Boolean(res.data.meta?.cloudinaryEnabled));
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    api
      .get("/media")
      .then((res) => {
        if (!active) return;
        setAssets(res.data.data || []);
        setCloudinaryEnabled(Boolean(res.data.meta?.cloudinaryEnabled));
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
  }, []);

  const handleUpload = async (file) => {
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("image", file);
      fd.append("folder", "ts-advertising/library");
      await api.post("/media/upload", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      loadMedia();
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const copyUrl = (id, url) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(""), 1500);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this image asset?")) return;
    try {
      await api.delete(`/media/${id}`);
      loadMedia();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E1B3A]">Media Library</h1>
          <p className="text-sm text-[#4A4668] mt-1">
            Storage mode:{" "}
            <span className="font-bold text-[#6254E8]">
              {cloudinaryEnabled ? "Cloudinary CDN" : "Local /uploads (set CLOUDINARY_* env vars for CDN)"}
            </span>
          </p>
        </div>

        <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl ts-gradient-primary text-white text-sm font-semibold ts-glow cursor-pointer">
          {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
          {uploading ? "Uploading..." : "Upload Image"}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleUpload(e.target.files?.[0])}
          />
        </label>
      </div>

      {error && <ErrorBanner message={error} onRetry={loadMedia} />}

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 animate-pulse">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-44 rounded-2xl bg-white border border-[#E8E5F8]" />
          ))}
        </div>
      ) : assets.length === 0 ? (
        <div className="rounded-3xl bg-white border border-dashed border-[#D6CEFF] p-12 text-center text-sm text-[#706B8E]">
          No uploaded images yet. Upload client logos, project thumbnails, or blog images above.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {assets.map((asset) => (
            <div
              key={asset._id}
              className="rounded-2xl bg-white border border-[#E8E5F8] overflow-hidden ts-card-shadow flex flex-col justify-between"
            >
              <div className="h-40 bg-[#F7F7FB] flex items-center justify-center p-2 overflow-hidden">
                <img src={asset.url} alt={asset.altText || asset.filename} className="max-h-full max-w-full object-contain" />
              </div>
              <div className="p-3.5 border-t border-[#F0EEFA] space-y-2.5">
                <p className="text-xs font-bold text-[#1E1B3A] truncate">{asset.filename}</p>
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => copyUrl(asset._id, asset.url)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F5F3FF] text-[#4033B9] text-xs font-semibold cursor-pointer"
                  >
                    {copiedId === asset._id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedId === asset._id ? "Copied" : "Copy URL"}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(asset._id)}
                    className="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 cursor-pointer"
                    aria-label="Delete asset"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
