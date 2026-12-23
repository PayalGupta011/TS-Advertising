import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import portfolioHeroBg from "../assets/portfolio-hero-bg.jpg";
import {
  Search,
  ArrowRight,
  Sparkles,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  Building2,
  Stethoscope,
  LayoutDashboard,
  HeartHandshake,
  Dumbbell,
  Smartphone,
  ShieldCheck,
} from "lucide-react";
import api from "../services/api";
import SeoHead from "../components/common/SeoHead";
import { ProjectCard } from "../components/common/Cards";
import ProjectMarquee from "../components/common/ProjectMarquee";
import { CardGridSkeleton, ErrorBanner } from "../components/common/StateViews";

const CATEGORIES = [
  { value: "All", label: "All" },
  { value: "Website Development", label: "Web Dev" },
  { value: "App Development", label: "App Dev" },
  { value: "Digital Marketing", label: "Marketing" },
  { value: "Social Media Management", label: "Social Media" },
  { value: "Graphic Designing", label: "Design" },
  { value: "Video Editing", label: "Video" },
  { value: "SEO", label: "SEO" },
  { value: "Meta Ads & Paid Advertising", label: "Meta Ads" },
];

const SAAS_SYSTEMS = [
  { title: "School Management", tag: "Campus & Fees ERP", icon: GraduationCap },
  { title: "College Management", tag: "Admissions & Portal", icon: Building2 },
  { title: "Hospital Systems (MRN)", tag: "OPD & Patient Records", icon: Stethoscope },
  { title: "Custom CRM Software", tag: "Leads & Automation", icon: LayoutDashboard },
  { title: "Matrimonial Platforms", tag: "Matchmaking Web & App", icon: HeartHandshake },
  { title: "Gym Management", tag: "Billing & Attendance", icon: Dumbbell },
  { title: "On-Demand Super Apps", tag: "OLX / OYO / Uber / Zomato", icon: Smartphone },
];

const HERO_ROTATING_WORDS = [
  "High-Converting Websites",
  "Android & iOS Apps",
  "Memorable Brand Designs",
  "Viral Reels & Growth Ads",
];

export default function PortfolioPage() {
  const prefersReducedMotion = useReducedMotion();
  const [heroWordIdx, setHeroWordIdx] = useState(0);
  const [projects, setProjects] = useState([]);
  const [marqueeProjects, setMarqueeProjects] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProjects = async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({ page: "1", limit: "30" });
      if (category !== "All") params.set("category", category);
      if (search.trim()) params.set("search", search.trim());
      const res = await api.get(`/projects?${params.toString()}`);
      setProjects(res.data.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const timer = setInterval(() => {
      setHeroWordIdx((prev) => (prev + 1) % HERO_ROTATING_WORDS.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    let active = true;
    api
      .get("/projects?limit=30")
      .then((res) => {
        if (active) setMarqueeProjects(res.data.data || []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams({ page: "1", limit: "30" });
    if (category !== "All") params.set("category", category);
    if (search.trim()) params.set("search", search.trim());
    api
      .get(`/projects?${params.toString()}`)
      .then((res) => {
        if (!active) return;
        setProjects(res.data.data || []);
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
  }, [category]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setShowAll(false);
    fetchProjects();
  };

  const visibleProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <>
      <SeoHead
        pageKey="portfolio"
        title="Portfolio & Our Work | TS Advertising"
        description="Explore TS Advertising portfolio across website development, mobile apps, social media, branding, video editing, and SEO."
        canonicalPath="/portfolio"
      />

      {/* Split Editorial Portfolio Showcase Hero */}
      <section className="relative overflow-hidden border-b border-[#E8E5F8] bg-gradient-to-br from-white via-[#FDFCFF] to-[#F3EEFF] pt-12 pb-8 sm:pt-16 sm:pb-10 lg:pt-18 lg:pb-10">
        {/* Subtle dot grid & ambient purple aura */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: "radial-gradient(#C4B5FD 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />
        <div className="pointer-events-none absolute -top-28 -right-20 w-[400px] h-[400px] rounded-full bg-[#DDD6FE]/45 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-[340px] h-[340px] rounded-full bg-[#E9E5FF]/60 blur-3xl" />

        <div className="relative z-10 max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & Search */}
            <div className="lg:col-span-7">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#DFD5FE] shadow-[0_8px_20px_-12px_rgba(98,84,232,0.3)] mb-6"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#6D28D9]" />
                <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#4033B9]">
                  Portfolio Showcase
                </span>
              </motion.div>

              <motion.h1
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="text-[34px] sm:text-[48px] lg:text-[52px] xl:text-[56px] font-extrabold text-[#120D2D] leading-[1.1] tracking-[-0.028em]"
              >
                Crafted{" "}
                <span className="relative inline-block pb-2.5 pr-1">
                  <span className="font-editorial italic font-extrabold bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] bg-clip-text text-transparent">
                    Work &amp; Projects
                  </span>
                  <svg
                    viewBox="0 0 320 18"
                    className="absolute left-0 bottom-0 w-full h-3.5 pointer-events-none"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient id="portfolio-swoosh-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#6D28D9" />
                        <stop offset="70%" stopColor="#6254E8" />
                        <stop offset="100%" stopColor="#B8A9FA" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d="M4 13C88 3 212 2 316 11"
                      stroke="url(#portfolio-swoosh-grad)"
                      strokeWidth="4.2"
                      strokeLinecap="round"
                      initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.85, delay: 0.35, ease: "easeOut" }}
                    />
                  </svg>
                </span>
              </motion.h1>

              {/* High-Contrast Kinetic Rotating Specialty Line */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.22 }}
                className="mt-5 flex flex-wrap items-center gap-2.5 text-[15px] sm:text-lg font-semibold text-[#2A254F]"
              >
                <span>Delivering</span>
                <span className="relative inline-flex items-center justify-center min-w-[235px] sm:min-w-[270px] h-9 overflow-hidden rounded-full bg-[#EFEAFF] border border-[#D8CEFC] px-4 shadow-xs">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={HERO_ROTATING_WORDS[heroWordIdx]}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
                      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                      className="font-extrabold text-[#5B21B6] whitespace-nowrap text-xs sm:text-[15px]"
                    >
                      {HERO_ROTATING_WORDS[heroWordIdx]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </motion.div>

              {/* Crisp Elevated Search Form */}
              <motion.form
                onSubmit={handleSearchSubmit}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.32 }}
                className="mt-7 max-w-xl flex gap-2.5"
              >
                <div className="flex-1 flex items-center gap-2.5 px-4 py-3 rounded-full bg-white border-[1.5px] border-[#DFD5FE] shadow-[0_10px_28px_-14px_rgba(98,84,232,0.28)] focus-within:border-[#6D28D9] transition-colors">
                  <Search className="w-4 h-4 text-[#6D28D9] shrink-0" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search projects, clients, or tech..."
                    className="w-full text-sm text-[#1E1B3A] placeholder:text-[#706B8E] outline-none bg-transparent min-w-0"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 sm:px-7 py-3 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] text-white text-sm font-bold cursor-pointer shadow-[0_12px_26px_-8px_rgba(98,84,232,0.45)] hover:opacity-95 transition shrink-0"
                >
                  Search
                </button>
              </motion.form>
            </div>

            {/* Right Framed Portfolio Showcase */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: "easeOut" }}
              className="lg:col-span-5 relative"
            >
              <div className="pointer-events-none hidden sm:block absolute -inset-2.5 rounded-[34px] bg-gradient-to-br from-[#6D28D9]/18 via-[#A78BFA]/15 to-transparent -rotate-2" />

              <div className="relative rounded-[30px] p-2 bg-white border-[1.5px] border-[#E0D6FE] shadow-[0_24px_60px_-20px_rgba(64,51,185,0.28)]">
                <div className="relative aspect-[4/3] lg:aspect-[5/4] rounded-[24px] overflow-hidden bg-[#F5F3FF]">
                  <img
                    src={portfolioHeroBg}
                    alt="TS Advertising creative design and development showcase studio"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#14102B]/35 to-transparent" />
                </div>
              </div>

              {/* Floating Top-Right Status Badge */}
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex absolute -top-4 -right-3 z-20 items-center gap-2 px-4 py-2 rounded-2xl bg-white border border-[#E0D6FE] shadow-[0_14px_30px_-10px_rgba(64,51,185,0.28)]"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-extrabold text-[#14102B]">
                  Live Showcase
                </span>
              </motion.div>

              {/* Floating Bottom-Left Project Summary Badge */}
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                className="relative sm:absolute sm:-bottom-5 sm:-left-5 z-20 mt-4 sm:mt-0 inline-flex items-center gap-3 px-4 py-3 rounded-2xl bg-white border border-[#E0D6FE] shadow-[0_16px_34px_-12px_rgba(64,51,185,0.3)]"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#5B21B6] text-white flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-[#14102B] leading-tight">
                    {marqueeProjects.length > 0
                      ? `${marqueeProjects.length}+ Projects`
                      : "Featured Work"}
                  </p>
                  <p className="text-[11px] font-semibold text-[#6254E8] mt-0.5">
                    Web • App • Branding
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Crisp Category Filter Pills Row */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.4 }}
            className="mt-10 sm:mt-12 pt-6 border-t border-[#E6DFFA] flex flex-nowrap sm:flex-wrap items-center sm:justify-center gap-2 overflow-x-auto sm:overflow-visible no-scrollbar pb-1"
          >
            {CATEGORIES.map((cat) => {
              const isActive = category === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => {
                    setCategory(cat.value);
                    setShowAll(false);
                  }}
                  className={`relative shrink-0 px-4 py-2 rounded-full text-xs sm:text-[13px] font-bold transition cursor-pointer ${
                    isActive
                      ? "text-white"
                      : "bg-white border border-[#DFD5FE] text-[#2A254F] hover:border-[#6D28D9] hover:text-[#6D28D9] shadow-xs"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolioActiveCatPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] shadow-[0_8px_20px_-6px_rgba(98,84,232,0.5)]"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 space-y-10">
          {/* Smooth Project Marquee */}
          {marqueeProjects.length > 0 && (
            <div className="space-y-2.5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#6254E8] text-center">
                Live Project Highlights ({marqueeProjects.length} Delivered)
              </p>
              <ProjectMarquee projects={marqueeProjects} />
            </div>
          )}

          {error && <ErrorBanner message={error} onRetry={fetchProjects} />}

          {/* Single Unified Showcase Card showing 3 projects initially + View More */}
          <div className="rounded-[30px] bg-[#FAF8FF] border-[1.5px] border-[#C8BDFB] p-6 sm:p-8 shadow-[0_16px_42px_-16px_rgba(98,84,232,0.16)] space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E2D9FF]">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#6254E8]">
                  {category === "All" ? "Featured Work" : category}
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#1A1446] mt-0.5">
                  Project Showcase ({projects.length})
                </h2>
              </div>

              {projects.length > 3 && (
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border-[1.5px] border-[#C8BDFB] hover:border-[#6254E8] text-xs sm:text-sm font-bold text-[#4033B9] hover:text-[#6254E8] transition cursor-pointer"
                >
                  {showAll ? (
                    <>
                      Show Top 3 <ChevronUp className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      View More ({projects.length - 3} More) <ChevronDown className="w-4 h-4" />
                    </>
                  )}
                </button>
              )}
            </div>

            {loading ? (
              <CardGridSkeleton count={3} />
            ) : visibleProjects.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {visibleProjects.map((p, idx) => (
                    <motion.div
                      key={p._id}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: Math.min(idx, 5) * 0.06 }}
                    >
                      <ProjectCard project={p} />
                    </motion.div>
                  ))}
                </div>

                {projects.length > 3 && (
                  <div className="pt-2 text-center">
                    <button
                      type="button"
                      onClick={() => setShowAll((prev) => !prev)}
                      className="inline-flex items-center gap-2 px-7 py-3 rounded-full ts-gradient-primary text-white text-sm font-semibold ts-glow hover:opacity-95 transition cursor-pointer"
                    >
                      {showAll ? "Show Less Projects" : `View All ${projects.length} Projects`}
                      {showAll ? <ChevronUp className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                    </button>
                  </div>
                )}
              </>
            ) : (
              <p className="text-center text-sm text-[#4A4668] py-8">
                No projects match this filter yet. Try another category!
              </p>
            )}
          </div>

          {/* Enterprise & SaaS Solutions Showcase */}
          <div className="relative rounded-[30px] bg-gradient-to-br from-white via-[#FDFCFF] to-[#F3EEFF] border-[1.5px] border-[#DFD6FE] p-6 sm:p-9 lg:p-10 shadow-[0_18px_48px_-18px_rgba(98,84,232,0.18)] overflow-hidden space-y-7">
            <div className="pointer-events-none -top-16 -right-16 absolute w-56 h-56 rounded-full bg-[#E9E1FF]/70 blur-3xl" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-[#E5DFFA]">
              <div>
                <div className="flex items-center gap-3 mb-2.5">
                  <span className="h-[1.5px] w-8 bg-[#6D28D9]/70" />
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#6D28D9]">
                    Enterprise &amp; SaaS Solutions
                  </span>
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#14102B] leading-tight">
                  Private Custom Systems{" "}
                  <span className="italic font-extrabold bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] bg-clip-text text-transparent">
                    (Demo on Request)
                  </span>
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-[#4A4668] max-w-xl">
                  NDA-protected web &amp; mobile platforms engineered for institutions and enterprises—live walkthroughs available upon request.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] text-white text-xs sm:text-sm font-bold shadow-[0_12px_26px_-6px_rgba(98,84,232,0.45)] hover:opacity-95 transition"
                >
                  Request Live Demo <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
              {SAAS_SYSTEMS.map((sys, idx) => {
                const IconComp = sys.icon;
                return (
                  <motion.div
                    key={sys.title}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                    className="group rounded-2xl bg-white border-[1.4px] border-[#E6DFFA] hover:border-[#6D28D9] p-4 flex items-start gap-3.5 shadow-[0_8px_22px_-12px_rgba(98,84,232,0.14)] hover:shadow-[0_14px_30px_-10px_rgba(109,40,217,0.24)] hover:-translate-y-0.5 transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#F4EFFF] border border-[#E2D6FF] text-[#6D28D9] group-hover:bg-gradient-to-br group-hover:from-[#6D28D9] group-hover:to-[#6254E8] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-extrabold text-[#14102B] leading-snug group-hover:text-[#5B21B6] transition-colors">
                        {sys.title}
                      </h3>
                      <p className="text-[11px] font-semibold text-[#6D28D9]/85 mt-0.5 truncate">
                        {sys.tag}
                      </p>
                    </div>
                  </motion.div>
                );
              })}

              <Link
                to="/contact"
                className="group rounded-2xl bg-[#F7F4FF] border-[1.5px] border-dashed border-[#A78BFA] hover:border-solid hover:border-[#6D28D9] hover:bg-white p-4 flex items-center gap-3.5 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6D28D9] to-[#6254E8] text-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-extrabold text-[#14102B]">Need Custom SaaS?</h3>
                  <p className="text-[11px] font-bold text-[#6D28D9] inline-flex items-center gap-1 mt-0.5">
                    Book Private Demo <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
