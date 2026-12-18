import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import api from "../services/api";
import SeoHead from "../components/common/SeoHead";
import { ErrorBanner } from "../components/common/StateViews";

export default function BlogDetailPage() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    api
      .get(`/blogs/${slug}`)
      .then((res) => {
        if (active) setBlog(res.data.data);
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
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 animate-pulse space-y-5">
        <div className="h-10 w-3/4 rounded bg-[#F5F3FF]" />
        <div className="h-64 rounded-3xl bg-[#F7F7FB]" />
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 space-y-5">
        <ErrorBanner message={error || "Article not found"} />
        <Link to="/blog" className="inline-flex items-center gap-2 font-semibold text-[#6254E8]">
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>
      </div>
    );
  }

  const publishedDate = blog.publishedAt
    ? new Date(blog.publishedAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: blog.title,
    description: blog.seo?.description || blog.excerpt,
    datePublished: blog.publishedAt,
    author: { "@type": "Person", name: blog.author?.name || "TS Advertising Editorial" },
  };

  return (
    <>
      <SeoHead
        title={blog.seo?.title || `${blog.title} | TS Advertising Blog`}
        description={blog.seo?.description || blog.excerpt}
        canonicalPath={`/blog/${blog.slug}`}
        ogImage={blog.seo?.ogImage || blog.featuredImage}
        schema={articleSchema}
      />

      <article className="bg-white">
        <header className="ts-gradient-hero py-14 sm:py-18 border-b border-[#E8E5F8]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#4033B9] hover:text-[#6254E8] mb-6"
            >
              <ArrowLeft className="w-4 h-4" /> All Articles
            </Link>

            <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-[#E8E5F8] text-xs font-bold text-[#4033B9] mb-4">
              {blog.category}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1E1B3A] leading-tight">
              {blog.title}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-[#4A4668]">
              <span className="inline-flex items-center gap-2 font-semibold text-[#1E1B3A]">
                <User className="w-4 h-4 text-[#6254E8]" />
                {blog.author?.name || "TS Advertising Editorial"}
              </span>
              {publishedDate && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#6254E8]" /> {publishedDate}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#6254E8]" /> {blog.readTime || "4 min read"}
              </span>
            </div>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
          {blog.featuredImage && (
            <img
              src={blog.featuredImage}
              alt={blog.title}
              className="w-full max-h-[460px] object-cover rounded-3xl border border-[#E8E5F8] ts-card-shadow"
            />
          )}

          <p className="text-lg font-medium text-[#4033B9] bg-[#F5F3FF] border border-[#E9E5FF] rounded-2xl p-6 leading-relaxed">
            {blog.excerpt}
          </p>

          <div className="space-y-4 text-base text-[#1E1B3A] leading-relaxed whitespace-pre-line">
            {blog.content}
          </div>

          {blog.tags?.length > 0 && (
            <div className="pt-6 border-t border-[#E8E5F8] flex flex-wrap gap-2">
              {blog.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg bg-[#F7F7FB] border border-[#E8E5F8] text-xs font-semibold text-[#4A4668]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>
    </>
  );
}
