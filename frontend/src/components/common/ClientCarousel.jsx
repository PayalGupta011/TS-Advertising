import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { ClientCard } from "./Cards";

const FILTER_OPTIONS = [
  { key: "all", label: "All" },
  { key: "website", label: "Web Dev" },
  { key: "digital", label: "Digital Marketing" },
  { key: "social", label: "Social Media" },
  { key: "video", label: "Video Editing" },
  { key: "graphic", label: "Graphic Design" },
  { key: "app", label: "App Dev" },
  { key: "seo", label: "SEO" },
];

function clientMatchesFilter(client, filterKey) {
  if (filterKey === "all") return true;
  const labels = (client.serviceLabels || []).map((s) => String(s).toLowerCase());
  const category = String(client.category || "").toLowerCase();
  const haystacks = [...labels, category];

  const termsMap = {
    website: ["website", "web dev", "web"],
    digital: ["digital marketing", "meta ads", "ads", "marketing"],
    social: ["social media", "instagram", "facebook"],
    video: ["video", "reels"],
    graphic: ["graphic", "logo", "brand"],
    app: ["app", "android", "ios"],
    seo: ["seo"],
  };

  const terms = termsMap[filterKey] || [filterKey];
  return haystacks.some((item) => terms.some((t) => item.includes(t)));
}

function useVisibleCount() {
  const [count, setCount] = useState(() => {
    if (typeof window === "undefined") return 3;
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  });

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setCount(3);
      else if (window.innerWidth >= 768) setCount(2);
      else setCount(1);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return count;
}

export default function ClientCarousel({
  clients = [],
  title = "Newest Brand Partners",
  badgeLabel = "Latest Clients",
  showHeader = true,
  showFilters = true,
}) {
  const prefersReducedMotion = useReducedMotion();
  const visibleCount = useVisibleCount();
  const [activeFilter, setActiveFilter] = useState("all");
  const [startIndex, setStartIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const filteredClients = useMemo(
    () => clients.filter((c) => clientMatchesFilter(c, activeFilter)),
    [clients, activeFilter]
  );

  const availableFilters = useMemo(
    () =>
      FILTER_OPTIONS.filter(
        (opt) => opt.key === "all" || clients.some((c) => clientMatchesFilter(c, opt.key))
      ),
    [clients]
  );

  const total = filteredClients.length;
  const effectiveVisible = Math.min(visibleCount, total || 1);
  const canNavigate = total > effectiveVisible;

  const visibleClients = useMemo(() => {
    if (total === 0) return [];
    const safeStart = startIndex % total;
    const list = [];
    for (let i = 0; i < effectiveVisible; i += 1) {
      list.push(filteredClients[(safeStart + i) % total]);
    }
    return list;
  }, [filteredClients, startIndex, effectiveVisible, total]);

  const handleSelectFilter = (key) => {
    setActiveFilter(key);
    setStartIndex(0);
    setDirection(1);
  };

  const handlePrev = () => {
    if (!canNavigate) return;
    setDirection(-1);
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    if (!canNavigate) return;
    setDirection(1);
    setStartIndex((prev) => (prev + 1) % total);
  };

  const safeStartDisplay = total > 0 ? (startIndex % total) + 1 : 0;

  return (
    <div className="rounded-[30px] bg-[#FAF8FF] border-[1.5px] border-[#DFD6FE] p-5 sm:p-8 lg:p-10 shadow-[0_14px_38px_-18px_rgba(98,84,232,0.16)]">
      {showHeader && (
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#6D28D9] to-[#6254E8] text-white text-xs font-bold shadow-xs">
              <Sparkles className="w-3.5 h-3.5" /> {badgeLabel}
            </span>
            <h2 className="text-xl sm:text-2xl lg:text-[26px] font-extrabold text-[#14102B]">
              {title}
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#DCD2FF] text-xs font-bold text-[#4033B9]">
              {total} {total === 1 ? "Client" : "Clients"}
            </span>
          </div>
        </div>
      )}

      {showFilters && availableFilters.length > 1 && (
        <div className="flex flex-wrap items-center gap-2 mb-7 pb-5 border-b border-[#EAE3FE]">
          {availableFilters.map((opt) => {
            const isActive = activeFilter === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => handleSelectFilter(opt.key)}
                className={`px-4 py-2 rounded-full text-xs sm:text-[13px] font-bold transition-all cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] text-white shadow-[0_8px_18px_-6px_rgba(98,84,232,0.45)]"
                    : "bg-white border border-[#DCD2FF] text-[#3B3363] hover:border-[#6D28D9] hover:text-[#6D28D9]"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      )}

      {total > 0 ? (
        <div className="relative sm:px-5 lg:px-6">
          {/* Left Carousel Arrow */}
          {canNavigate && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous clients"
              className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-20 w-11 h-11 rounded-full bg-white border-[1.5px] border-[#C8BDFB] text-[#6D28D9] items-center justify-center shadow-[0_10px_24px_-6px_rgba(98,84,232,0.32)] hover:bg-gradient-to-r hover:from-[#6D28D9] hover:to-[#6254E8] hover:text-white hover:border-transparent transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          {/* 3-Card Carousel Viewport */}
          <div className="overflow-hidden py-1">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${activeFilter}-${startIndex}-${effectiveVisible}`}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: direction > 0 ? 28 : -28 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 0, x: direction > 0 ? -28 : 28 }
                }
                transition={{ duration: 0.25, ease: "easeOut" }}
                className={`grid grid-cols-1 ${
                  effectiveVisible === 2
                    ? "md:grid-cols-2"
                    : effectiveVisible >= 3
                    ? "md:grid-cols-2 lg:grid-cols-3"
                    : ""
                } gap-5 lg:gap-6`}
              >
                {visibleClients.map((client) => (
                  <ClientCard key={`${activeFilter}-${client._id}`} client={client} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Carousel Arrow */}
          {canNavigate && (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next clients"
              className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-20 w-11 h-11 rounded-full bg-white border-[1.5px] border-[#C8BDFB] text-[#6D28D9] items-center justify-center shadow-[0_10px_24px_-6px_rgba(98,84,232,0.32)] hover:bg-gradient-to-r hover:from-[#6D28D9] hover:to-[#6254E8] hover:text-white hover:border-transparent transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          {/* Bottom Navigation Bar (Mobile Arrows + Slide Counter) */}
          {canNavigate && (
            <div className="mt-6 flex items-center justify-between sm:justify-center gap-4">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous clients mobile"
                className="sm:hidden inline-flex items-center gap-1 px-4 py-2 rounded-full bg-white border border-[#C8BDFB] text-xs font-bold text-[#4033B9] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" /> Prev
              </button>

              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-[#5B4CE6] bg-white border border-[#DCD2FF] px-3.5 py-1 rounded-full">
                  {safeStartDisplay} / {total}
                </span>
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next clients mobile"
                className="sm:hidden inline-flex items-center gap-1 px-4 py-2 rounded-full bg-gradient-to-r from-[#6D28D9] to-[#6254E8] text-xs font-bold text-white cursor-pointer"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl bg-white border border-[#E5DFFA] py-10 px-6 text-center">
          <p className="text-sm font-bold text-[#14102B]">No clients found for this category.</p>
          <button
            type="button"
            onClick={() => handleSelectFilter("all")}
            className="mt-3 px-4 py-2 rounded-full bg-[#F5F2FF] text-xs font-bold text-[#6D28D9] hover:bg-[#6D28D9] hover:text-white transition cursor-pointer"
          >
            Reset Filter
          </button>
        </div>
      )}
    </div>
  );
}
