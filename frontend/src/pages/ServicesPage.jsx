import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useSite } from "../context/SiteContext";
import SeoHead from "../components/common/SeoHead";
import { CardGridSkeleton } from "../components/common/StateViews";
import { ServiceCard } from "../components/common/Cards";

export default function ServicesPage() {
  const { services, loading } = useSite();
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(() => {
    const cats = Array.from(new Set(services.map((s) => s.category).filter(Boolean)));
    return ["All", ...cats];
  }, [services]);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return services;
    return services.filter((s) => s.category === selectedCategory);
  }, [services, selectedCategory]);

  return (
    <>
      <SeoHead
        pageKey="services"
        title="Services | TS Advertising"
        description="Explore Website Development, App Development, Digital Marketing, SEO, Social Media Management, Graphic Designing, Video Editing, and Meta Ads."
        canonicalPath="/services"
      />

      <section className="bg-gradient-to-br from-white via-[#FCFAFF] to-[#F3EEFF] py-10 sm:py-14 border-b border-[#E8E5F8]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#C8BDFB] text-xs font-bold uppercase tracking-wider text-[#4033B9] mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#6254E8]" /> Our Services
          </span>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#14102B] max-w-3xl mx-auto leading-tight">
            Digital, Creative &amp; IT{" "}
            <span className="relative inline-block pb-2">
              <span className="italic font-extrabold bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] bg-clip-text text-transparent">
                Solutions
              </span>
              <svg
                viewBox="0 0 200 12"
                className="absolute left-0 bottom-0 w-full h-2.5 pointer-events-none"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M4 9C56 3 136 2 196 7"
                  stroke="#6D28D9"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#4A4668] max-w-xl mx-auto">
            Select a service to explore deliverables, workflow, and request a custom quote.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] text-white shadow-[0_8px_18px_-6px_rgba(98,84,232,0.45)]"
                    : "bg-white border-[1.4px] border-[#DCD2FF] text-[#3B3363] hover:border-[#6D28D9] hover:text-[#6D28D9]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-22 bg-white">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12">
          {loading ? (
            <CardGridSkeleton count={8} />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((svc, idx) => (
                <motion.div
                  key={svc._id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                >
                  <ServiceCard service={svc} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
