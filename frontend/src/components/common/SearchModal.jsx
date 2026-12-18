import { useEffect, useState } from "react";
import { Search, X, ArrowRight, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function SearchModal({ open, onClose }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleClose = () => {
    setQuery("");
    setResults(null);
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setQuery("");
        setResults(null);
        onClose();
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || query.trim().length < 2) return;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await api.get(`/search?q=${encodeURIComponent(query.trim())}`);
        setResults(res.data.data);
      } catch {
        setResults(null);
      } finally {
        setLoading(false);
      }
    }, 280);
    return () => clearTimeout(timer);
  }, [query, open]);

  if (!open) return null;

  const goTo = (path) => {
    handleClose();
    navigate(path);
  };

  const groups = results
    ? [
        { label: "Services", items: results.services, prefix: "/services", field: "title" },
        { label: "Clients", items: results.clients, prefix: "/clients", field: "name" },
        { label: "Projects", items: results.projects, prefix: "/portfolio", field: "title" },
        { label: "Case Studies", items: results.caseStudies, prefix: "/case-studies", field: "title" },
        { label: "Blog Insights", items: results.blogs, prefix: "/blog", field: "title" },
      ].filter((g) => g.items?.length > 0)
    : [];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1E1B3A]/25 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-2xl rounded-3xl bg-white border border-[#E8E5F8] ts-card-shadow overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E8E5F8]">
          <Search className="w-5 h-5 text-[#6254E8]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => {
              const val = e.target.value;
              setQuery(val);
              if (val.trim().length < 2) setResults(null);
            }}
            placeholder="Search services, clients, portfolio projects, or blogs..."
            className="flex-1 bg-transparent text-[#1E1B3A] placeholder:text-[#706B8E] outline-none text-base"
          />
          {loading && <Loader2 className="w-4 h-4 text-[#6254E8] animate-spin" />}
          <button
            type="button"
            onClick={handleClose}
            className="p-1.5 rounded-lg text-[#706B8E] hover:bg-[#F5F3FF] hover:text-[#1E1B3A] cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-4">
          {query.trim().length < 2 ? (
            <p className="text-sm text-[#706B8E] text-center py-8">
              Type at least 2 characters to search across TS Advertising.
            </p>
          ) : loading ? (
            <p className="text-sm text-[#706B8E] text-center py-8">Searching...</p>
          ) : groups.length === 0 ? (
            <p className="text-sm text-[#706B8E] text-center py-8">
              No matching results found for “{query}”.
            </p>
          ) : (
            <div className="space-y-5">
              {groups.map((group) => (
                <div key={group.label}>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#6254E8] px-3 mb-2">
                    {group.label}
                  </p>
                  <div className="space-y-1">
                    {group.items.map((item) => (
                      <button
                        key={item._id}
                        type="button"
                        onClick={() => goTo(`${group.prefix}/${item.slug}`)}
                        className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#F5F3FF] text-left transition cursor-pointer"
                      >
                        <span className="font-semibold text-sm text-[#1E1B3A]">{item[group.field]}</span>
                        <ArrowRight className="w-4 h-4 text-[#6254E8]" />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
