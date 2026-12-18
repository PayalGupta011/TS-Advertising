import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Search, Calendar, Clock, ArrowRight, Sparkles } from "lucide-react";
import api from "../services/api";
import SeoHead from "../components/common/SeoHead";
import { BlogCard } from "../components/common/Cards";
import { CardGridSkeleton, EmptyState, ErrorBanner, Pagination } from "../components/common/StateViews";

const BLOG_CATEGORIES = [
  "All",
  "Digital Marketing",
  "SEO",
  "Website Development",
  "Social Media",
  "Branding",
  "Video & Ads",
];

export default function BlogPage() {
  const prefersReducedMotion = useReducedMotion();
  const [blogs, setBlogs] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({ pages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadBlogs = async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({ page: String(page), limit: "9" });
      if (category !== "All") params.set("category", category);
      if (search.trim()) params.set("search", search.trim());
      const res = await api.get(`/blogs?${params.toString()}`);
      setBlogs(res.data.data || []);
      setMeta(res.data.meta || { pages: 1 });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams({ page: String(page), limit: "9" });
    if (category !== "All") params.set("category", category);
    if (search.trim()) params.set("search", search.trim());
    api
      .get(`/blogs?${params.toString()}`)
      .then((res) => {
        if (!active) return;
        setBlogs(res.data.data || []);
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
  }, [category, page]);

  const featuredBlog = page === 1 && !search.trim() && blogs.length > 0 ? blogs[0] : null;
  const gridBlogs = featuredBlog ? blogs.slice(1) : blogs;

  return (
    <>
      <SeoHead
        pageKey="blog"
        title="Blog & Insights | TS Advertising"
        description="Actionable articles on website performance, technical SEO, social media growth, and Meta Ads from TS Advertising."
        canonicalPath="/blog"
      />

      <section className="bg-gradient-to-br from-white via-[#FCFAFF] to-[#F3EEFF] py-12 sm:py-16 border-b border-[#E8E5F8]">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#C8BDFB] text-xs font-bold uppercase tracking-wider text-[#4033B9] mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#6254E8]" /> Insights
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1A1446] tracking-tight leading-tight">
              TS Advertising{" "}
              <span className="relative inline-block text-[#6254E8]">
                Blog &amp; Guides
                <svg
                  viewBox="0 0 240 12"
                  className="w-full h-2.5 -mt-0.5 text-[#6254E8]"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M4 9C68 3 164 2 236 7"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#4A4668] max-w-xl mx-auto">
              Actionable tips on web speed, SEO, branding, and paid campaigns.
            </p>
          </motion.div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setPage(1);
              loadBlogs();
            }}
            className="mt-6 max-w-md mx-auto flex gap-2"
          >
            <div className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border-[1.5px] border-[#C8BDFB] focus-within:border-[#6254E8]">
              <Search className="w-4 h-4 text-[#706B8E]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search articles..."
                className="w-full text-sm outline-none bg-transparent"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full ts-gradient-primary text-white text-sm font-semibold cursor-pointer ts-glow"
            >
              Search
            </button>
          </form>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setPage(1);
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  category === cat
                    ? "ts-gradient-primary text-white shadow-sm"
                    : "bg-white border-[1.5px] border-[#C8BDFB] text-[#4A4668] hover:border-[#6254E8]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12 space-y-10">
          {error && <ErrorBanner message={error} onRetry={loadBlogs} />}

          {loading ? (
            <CardGridSkeleton count={6} />
          ) : blogs.length > 0 ? (
            <>
              {featuredBlog && (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45 }}
                >
                  <Link
                    to={`/blog/${featuredBlog.slug}`}
                    className="group grid grid-cols-1 lg:grid-cols-12 rounded-[28px] border-[1.5px] border-[#C8BDFB] hover:border-[#6254E8] bg-gradient-to-br from-[#FAF8FF] to-white overflow-hidden shadow-[0_16px_42px_-16px_rgba(64,51,185,0.16)] transition"
                  >
                    <div className="lg:col-span-5 bg-gradient-to-br from-[#F3EFFF] to-[#E6DEFF] min-h-[240px] flex items-center justify-center overflow-hidden">
                      {featuredBlog.featuredImage ? (
                        <img
                          src={featuredBlog.featuredImage}
                          alt={featuredBlog.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        />
                      ) : (
                        <div className="p-8 text-center">
                          <span className="inline-block px-3.5 py-1 rounded-full bg-white text-[#4033B9] text-xs font-extrabold mb-3">
                            Featured Insight
                          </span>
                          <p className="text-lg font-extrabold text-[#4033B9]">{featuredBlog.category}</p>
                        </div>
                      )}
                    </div>

                    <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-[#706B8E] mb-3">
                          <span className="px-3 py-1 rounded-full bg-[#EFEAFF] text-[#4033B9] font-bold">
                            {featuredBlog.category}
                          </span>
                          {featuredBlog.publishedAt && (
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-[#6254E8]" />
                              {new Date(featuredBlog.publishedAt).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })}
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-[#6254E8]" />
                            {featuredBlog.readTime}
                          </span>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A1446] group-hover:text-[#6254E8] transition-colors">
                          {featuredBlog.title}
                        </h2>
                        <p className="mt-3 text-sm sm:text-base text-[#4A4668] leading-relaxed">
                          {featuredBlog.excerpt}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[#EAE5FA] inline-flex items-center gap-2 text-sm font-bold text-[#6254E8]">
                        <span>Read Full Article</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )}

              {gridBlogs.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                  {gridBlogs.map((b, idx) => (
                    <motion.div
                      key={b._id}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.4, delay: idx * 0.06 }}
                    >
                      <BlogCard blog={b} />
                    </motion.div>
                  ))}
                </div>
              )}

              <Pagination page={page} pages={meta.pages} onPageChange={setPage} />
            </>
          ) : (
            <EmptyState
              title="No Articles Found"
              description="Try a different search keyword or publish new articles from Admin > Blog Management."
              actionLabel="Contact Our Team"
              actionTo="/contact"
            />
          )}
        </div>
      </section>
    </>
  );
}
