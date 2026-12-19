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
    if (prefersReducedMotion) return undefined;
    const timer = setInterval(() => {
      setHeroWordIdx((prev) => (prev + 1) % HERO_ROTATING_WORDS.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [prefersReducedMotion]);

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

      {/* Translucent Purple-Tinted Showcase Hero with Kinetic Typography */}
      <section className="relative overflow-hidden border-b border-[#DCD2FF] min-h-[540px] sm:min-h-[600px] lg:min-h-[calc(100vh-82px)] flex items-center py-16 sm:py-20 lg:py-24 bg-[#4033B9]">
        {/* Crisp Showcase Desk Studio Photo */}
        <motion.img
          src={portfolioHeroBg}
          alt="TS Advertising creative design and development showcase studio"
          initial={prefersReducedMotion ? false : { scale: 1.06, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.0, ease: "easeOut" }}
          className="pointer-events-none absolute inset-0 w-full h-full object-cover object-[center_62%]"
        />

        {/* Transparent Royal-Purple Brand Tint */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(64, 51, 185, 0.66) 0%, rgba(98, 84, 232, 0.48) 50%, rgba(75, 57, 207, 0.64) 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(44, 31, 148, 0.42) 0%, rgba(44, 31, 148, 0.14) 70%, transparent 100%)",
          }}
        />

        {/* Subtle Floating Geometric Ring Accents */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, -10, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full border border-white/15 bg-white/[0.04]"
        />
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, 12, 0], rotate: [0, -8, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-28 -right-24 w-80 h-80 rounded-full border border-white/15 bg-white/[0.04]"
        />

        <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 text-center">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/18 backdrop-blur-md border border-white/35 shadow-[0_10px_24px_-10px_rgba(20,10,70,0.4)] mb-5"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#E9E5FF]" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              Portfolio Showcase
            </span>
          </motion.div>

          <h1 className="about-hero-heading text-white drop-shadow-[0_6px_26px_rgba(18,8,58,0.42)]">
            <motion.span
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 26, filter: "blur(8px)" }
              }
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block mr-[0.28em]"
            >
              Crafted
            </motion.span>
            <motion.span
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 28, filter: "blur(10px)" }
              }
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block relative pb-4"
            >
              <span className="about-hero-accent inline-block pr-1.5">
                Work &amp; Projects
              </span>
              <svg
                viewBox="0 0 320 18"
                className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[92%] sm:w-full h-3.5 pointer-events-none"
                fill="none"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="portfolio-swoosh-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#E9E5FF" />
                    <stop offset="55%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#C4B5FD" />
                  </linearGradient>
                </defs>
                <motion.path
                  d="M4 12C90 3 224 3 316 10"
                  stroke="url(#portfolio-swoosh-grad)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.45, ease: "easeOut" }}
                />
              </svg>
            </motion.span>
          </h1>

          {/* Kinetic Rotating Specialty Line */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.36 }}
            className="mt-5 flex flex-wrap items-center justify-center gap-2.5 text-base sm:text-lg lg:text-xl font-medium text-[#F5F3FF]"
          >
            <span className="opacity-90">Delivering</span>
            <span className="relative inline-flex items-center justify-center min-w-[235px] sm:min-w-[270px] h-9 overflow-hidden rounded-full bg-white/16 backdrop-blur-md border border-white/35 px-4">
              <AnimatePresence mode="wait">
                <motion.span
                  key={HERO_ROTATING_WORDS[heroWordIdx]}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  className="font-bold text-white whitespace-nowrap text-sm sm:text-base"
                >
                  {HERO_ROTATING_WORDS[heroWordIdx]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          {/* Elevated Glass Search Form */}
          <motion.form
            onSubmit={handleSearchSubmit}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="mt-7 max-w-lg mx-auto flex gap-2"
          >
            <div className="flex-1 flex items-center gap-2.5 px-4 py-3 rounded-full bg-white/95 backdrop-blur-md border border-white/70 shadow-[0_18px_40px_-10px_rgba(20,10,70,0.42)] focus-within:ring-2 focus-within:ring-white/70">
              <Search className="w-4 h-4 text-[#6254E8] shrink-0" />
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
              className="px-6 sm:px-7 py-3 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#4033B9] border border-white/35 text-white text-sm font-bold cursor-pointer shadow-[0_14px_30px_-8px_rgba(20,10,70,0.48)] hover:brightness-110 transition shrink-0"
            >
              Search
            </button>
          </motion.form>

          {/* Animated Category Filter Pills */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.54 }}
            className="mt-6 flex flex-nowrap sm:flex-wrap items-center sm:justify-center gap-2 overflow-x-auto sm:overflow-visible no-scrollbar py-2 px-1"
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
                      ? "text-[#4033B9]"
                      : "bg-white/14 backdrop-blur-md border border-white/30 text-white hover:bg-white/24 hover:border-white/55"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolioActiveCatPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-white shadow-[0_10px_24px_-6px_rgba(20,10,70,0.45)]"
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
