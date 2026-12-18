import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Search, Sparkles } from "lucide-react";
import api from "../services/api";
import SeoHead from "../components/common/SeoHead";
import MarqueeStrip from "../components/common/MarqueeStrip";
import ClientCarousel from "../components/common/ClientCarousel";
import HappyClientsSection from "../components/common/HappyClientsSection";
import { CardGridSkeleton, EmptyState, ErrorBanner } from "../components/common/StateViews";

export default function ClientsPage() {
  const prefersReducedMotion = useReducedMotion();
  const [clients, setClients] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchClients = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/clients?limit=60");
      setClients(res.data.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    api
      .get("/clients?limit=60")
      .then((res) => {
        if (active) {
          setClients(res.data.data || []);
          setError("");
        }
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

  const displayedClients = useMemo(() => {
    const q = search.trim().toLowerCase();
    const sorted = [...clients].sort(
      (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
    );
    if (!q) return sorted;
    return sorted.filter((c) => {
      const name = String(c.name || "").toLowerCase();
      const category = String(c.category || "").toLowerCase();
      const desc = String(c.shortDescription || "").toLowerCase();
      const labels = (c.serviceLabels || []).join(" ").toLowerCase();
      return name.includes(q) || category.includes(q) || desc.includes(q) || labels.includes(q);
    });
  }, [clients, search]);

  return (
    <>
      <SeoHead
        pageKey="clients"
        title="Our Clients | TS Advertising"
        description="Meet the businesses and brands partnering with TS Advertising across websites, social media, branding, and digital marketing."
        canonicalPath="/clients"
      />

      <section className="bg-gradient-to-br from-white via-[#FCFAFF] to-[#F3EEFF] py-12 sm:py-16 border-b border-[#E8E5F8]">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#C8BDFB] text-xs font-bold uppercase tracking-wider text-[#4033B9] mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#6254E8]" /> Our Clients
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1A1446] tracking-tight leading-tight">
              Brands Partnering With{" "}
              <span className="relative inline-block text-[#6254E8]">
                TS Advertising
                <svg viewBox="0 0 260 12" className="w-full h-2.5 -mt-0.5 text-[#6254E8]" fill="none" preserveAspectRatio="none">
                  <path d="M4 9C72 3 176 2 256 7" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#4A4668] max-w-xl mx-auto">
              Verified client logos, official websites, and services delivered.
            </p>
          </motion.div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-6 max-w-md mx-auto flex gap-2"
          >
            <div className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border-[1.5px] border-[#C8BDFB] focus-within:border-[#6254E8]">
              <Search className="w-4 h-4 text-[#706B8E]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search clients or industries..."
                className="w-full text-sm outline-none bg-transparent"
              />
            </div>
            {search.trim() && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="px-5 py-2.5 rounded-full bg-white border-[1.5px] border-[#C8BDFB] text-[#4033B9] text-sm font-semibold hover:border-[#6254E8] cursor-pointer"
              >
                Clear
              </button>
            )}
          </form>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12 space-y-10">
          {clients.length > 0 && <MarqueeStrip clients={clients} />}

          {error && <ErrorBanner message={error} onRetry={fetchClients} />}

          {loading ? (
            <CardGridSkeleton count={3} />
          ) : displayedClients.length > 0 ? (
            <ClientCarousel
              key={search.trim()}
              clients={displayedClients}
              title={search.trim() ? `Search Results for "${search.trim()}"` : "Newest Brand Partners"}
              badgeLabel={search.trim() ? "Filtered Clients" : "Latest Clients"}
              showHeader
              showFilters
            />
          ) : (
            <EmptyState
              title="No Clients Found"
              description="Try another keyword or clear your search filter."
              actionLabel="Get a Quote"
              actionTo="/get-a-quote"
            />
          )}
        </div>
      </section>

      <HappyClientsSection className="bg-[#F5F3FF]/60 border-t border-[#E8E5F8]" />
    </>
  );
}
